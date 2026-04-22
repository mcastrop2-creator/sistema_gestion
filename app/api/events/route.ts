import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";
// GET: Obtener todos los eventos
export async function GET() {
    try {
        const events = await prisma.event.findMany({
            orderBy: { dueDate: 'asc' }, // Los ordena por fecha de vencimiento
        });
        return NextResponse.json(events);
    } catch (error) {
        return NextResponse.json({ error: "Error al obtener los eventos" }, { status: 500 });
    }
}

// POST: Crear un nuevo evento
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, description, type, status, amount, dueDate, userId } = body;

        const newEvent = await prisma.event.create({
            data: {
                title,
                description,
                type,
                status,
                amount,
                dueDate: new Date(dueDate), // Aseguramos que sea formato Fecha
                userId, // Necesitaremos un ID de usuario válido creado en tu BD
            },
        });

        return NextResponse.json(newEvent, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Error al crear el evento" }, { status: 500 });
    }
}