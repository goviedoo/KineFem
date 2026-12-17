import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createGoogleEvent, deleteGoogleEvent } from "@/lib/calendar";
import { sendAppointmentEmail } from "@/lib/email";

const VALID_STATUS = ["pending", "confirmed", "cancelled"];

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const { id } = await params;
  try {
    const current = await prisma.appointment.findUnique({ where: { id } });
    if (!current) return NextResponse.json({ error: "Agendamiento no encontrado" }, { status: 404 });
    if (current.googleEventId) {
      await deleteGoogleEvent(current.googleEventId);
    }
    await prisma.appointment.delete({ where: { id } });
    await prisma.auditLog.create({
      data: { userId: session.sub, action: "appointment.delete", targetId: id, detail: `${current.date} ${current.time}` },
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("DELETE /api/admin/agendamientos/[id] error:", (e as Error)?.message?.slice(0, 300));
    return NextResponse.json({ error: "No se pudo eliminar el agendamiento" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const { id } = await params;
  let body: { status?: string; notes?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo JSON inválido" }, { status: 400 });
  }
  const { status } = body;
  const notes = typeof body.notes === "string" ? body.notes.slice(0, 1000) : undefined;
  if (!VALID_STATUS.includes(status as string)) {
    return NextResponse.json({ error: "Estado inválido" }, { status: 400 });
  }
  try {
    const current = await prisma.appointment.findUnique({ where: { id } });
    if (!current) return NextResponse.json({ error: "Agendamiento no encontrado" }, { status: 404 });

    let googleEventId = current.googleEventId;

    // Al confirmar una hora que aún no tiene evento, se crea en Calendar.
    if (status === "confirmed" && !googleEventId) {
      const ev = await createGoogleEvent({
        date: current.date,
        time: current.time,
        name: current.name,
        email: current.email,
        phone: current.phone,
        service: current.service,
        modality: current.modality,
        comuna: current.comuna,
        message: current.message,
      });
      googleEventId = ev.id || null;
    }
    // Al cancelar, se libera el bloque en Google Calendar.
    if (status === "cancelled" && googleEventId) {
      await deleteGoogleEvent(googleEventId);
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: {
        status: status as string,
        notes: notes !== undefined ? notes : current.notes,
        googleEventId,
        updatedBy: session.username,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.sub,
        action: `appointment.${status}`,
        targetId: id,
        detail: `${current.date} ${current.time} · ${current.status} → ${status}`,
      },
    });

    // La confirmación por correo no bloquea la respuesta.
    if (status === "confirmed" && current.status !== "confirmed") {
      try {
        await sendAppointmentEmail({
          date: updated.date,
          time: updated.time,
          name: updated.name,
          email: updated.email,
          phone: updated.phone,
          service: updated.service,
          modality: updated.modality,
          comuna: updated.comuna,
          message: updated.message,
          confirmed: true,
        });
      } catch (e) {
        console.error("Correo de confirmación falló:", (e as Error)?.message?.slice(0, 200));
      }
    }

    return NextResponse.json(updated);
  } catch (e) {
    console.error("PATCH /api/admin/agendamientos/[id] error:", (e as Error)?.message?.slice(0, 300));
    return NextResponse.json({ error: "No se pudo actualizar el agendamiento" }, { status: 500 });
  }
}
