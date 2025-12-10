import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/lib/models/User';
import { enviarEmailConfirmacion } from '@/lib/email';

export async function POST(request) {
  try {
    const { nombre, email, password } = await request.json();

    if (!nombre || !email || !password) {
      return NextResponse.json(
        { mensaje: 'Todos los campos son requeridos' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { mensaje: 'La contraseña debe tener al menos 6 caracteres' },
        { status: 400 }
      );
    }

    await connectDB();

    const usuarioExistente = await User.findOne({ email });
    if (usuarioExistente) {
      return NextResponse.json(
        { mensaje: 'El email ya está registrado' },
        { status: 400 }
      );
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const nuevoUsuario = new User({
      nombre,
      email,
      password: passwordHash,
    });

    await nuevoUsuario.save();

    await enviarEmailConfirmacion(email, nombre);

    return NextResponse.json(
      { mensaje: 'Usuario registrado exitosamente' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error en registro:', error);
    return NextResponse.json(
      { mensaje: 'Error del servidor' },
      { status: 500 }
    );
  }
}
