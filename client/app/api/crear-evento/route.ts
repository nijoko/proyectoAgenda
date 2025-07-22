import { u } from 'framer-motion/client';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const authHeader = request.headers.get('authorization');

    // Validación mejorada
    if (!body.email || !body.disponibilidad || !body.especialidad) {
      return NextResponse.json(
        { error: "Faltan campos requeridos" },
        { status: 400 }
      );
    }

    // Verificar token
    if (!authHeader) {
      return NextResponse.json(
        { error: "Token no proporcionado" },
        { status: 401 }
      );
    }
    const nestResponse = await fetch('http://server:4000/api/calendar/crear-evento', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader
      },
      credentials: 'include',
      body: JSON.stringify({
        nombre: body.nombre,
        rut: body.rut,
        email: body.email,
        especialidad: body.especialidad,
        disponibilidad: body.disponibilidad,
        motivo: body.motivo || "Sin motivo especificado",
        ubicacion: body.ubicacion,
        precio: body.precio

      })
    });

    // Manejar respuesta del backend
    if (nestResponse.status === 401) {
      return NextResponse.json(
        { error: "Sesión expirada" },
        { status: 401 }
      );
    }

    if (!nestResponse.ok) {
      const errorData = await nestResponse.json();
      return NextResponse.json(
        { error: errorData.message || "Error del servidor" },
        { status: nestResponse.status }
      );
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Error interno:', error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}