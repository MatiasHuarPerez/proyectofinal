import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/lib/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'secreto_por_defecto';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { mensaje: 'Email y contraseña son requeridos' },
        { status: 400 }
      );
    }

    await connectDB();

    const usuario = await User.findOne({ email });
    if (!usuario) {
      return NextResponse.json(
        { mensaje: 'Credenciales inválidas' },
        { status: 401 }
      );
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida) {
      return NextResponse.json(
        { mensaje: 'Credenciales inválidas' },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      { userId: usuario._id, email: usuario.email },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return NextResponse.json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
      },
    });
  } catch (error) {
    console.error('Error en login:', error);
    return NextResponse.json(
      { mensaje: 'Error del servidor' },
      { status: 500 }
    );
  }
}
