import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/lib/models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'secreto_por_defecto';

export async function GET(request) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { mensaje: 'Token no proporcionado' },
        { status: 401 }
      );
    }

    const token = authHeader.split(' ')[1];

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      
      await connectDB();
      
      const usuario = await User.findById(decoded.userId).select('-password');
      
      if (!usuario) {
        return NextResponse.json(
          { mensaje: 'Usuario no encontrado' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        usuario: {
          id: usuario._id,
          nombre: usuario.nombre,
          email: usuario.email,
          createdAt: usuario.createdAt,
        },
      });
    } catch {
      return NextResponse.json(
        { mensaje: 'Token inválido' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Error obteniendo perfil:', error);
    return NextResponse.json(
      { mensaje: 'Error del servidor' },
      { status: 500 }
    );
  }
}
