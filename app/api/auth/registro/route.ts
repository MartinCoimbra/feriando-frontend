import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { nombre, email, password, tipo, numeroFeriante } = await request.json();

        // Validar que los campos requeridos no estén vacíos
        if (!nombre || !email || !password || !tipo) {
            return NextResponse.json(
                { message: 'Faltan campos requeridos' },
                { status: 400 }
            );
        }

        // Validar que el email sea válido
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { message: 'Email inválido' },
                { status: 400 }
            );
        }

        // Validar longitud de contraseña
        if (password.length < 8) {
            return NextResponse.json(
                { message: 'La contraseña debe tener al menos 8 caracteres' },
                { status: 400 }
            );
        }

        // Validar que si es vendedor, tiene número de feriante
        if (tipo === 'vendedor' && !numeroFeriante) {
            return NextResponse.json(
                { message: 'Número de feriante requerido para vendedores' },
                { status: 400 }
            );
        }

        // IMPORTANTE: Aquí va la lógica real de registro con tu base de datos
        // Este es un ejemplo de cómo debería estructurarse

        // 1. Verificar si el email ya existe en BD
        // 2. Hash de la contraseña (usar bcrypt o similar)
        // 3. Crear usuario en BD
        // 4. Si es vendedor, crear registro en tabla de feriantes
        // 5. Crear sesión o JWT token
        // 6. Retornar datos del usuario

        return NextResponse.json(
            {
                message: 'Registro exitoso',
                user: {
                    id: '1',
                    nombre: nombre,
                    email: email,
                    tipo: tipo
                }
            },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { message: 'Error en el servidor' },
            { status: 500 }
        );
    }
}
