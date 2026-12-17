import type { Metadata } from "next";
import { BookingClient } from "@/components/BookingClient";

export const metadata: Metadata = {
  title: "Agendar hora online",
  description:
    "Reserva tu hora de kinesiología en KineFem Chile: elige día, horario, tratamiento y modalidad (consulta en Providencia, a domicilio u online). Sesiones de 60 minutos.",
  alternates: { canonical: "/agendamiento" },
};

export default async function AgendamientoPage({
  searchParams,
}: {
  searchParams: Promise<{ servicio?: string | string[] }>;
}) {
  const sp = await searchParams;
  const initialService = Array.isArray(sp.servicio) ? sp.servicio[0] : sp.servicio;

  return (
    <>
      <section className="sec first">
        <div className="wrap">
          <div className="pn v hp c">
            <span className="kicker">Agenda online</span>
            <h1>
              Reserva tu <em>hora</em> en KineFem
            </h1>
            <p className="lead">
              Elige el día y el horario que mejor te acomoden, el tratamiento y la modalidad de atención. Recibirás un correo con el detalle y
              nuestro equipo te contactará para confirmar tu hora.
            </p>
            <ul className="pills" style={{ marginTop: 22 }}>
              <li className="hl">Sesiones de 60 minutos</li>
              <li>Presencial en Providencia</li>
              <li>A domicilio</li>
              <li>Online por videollamada</li>
              <li>Confirmación por WhatsApp o correo</li>
            </ul>
          </div>
        </div>
      </section>

      <BookingClient initialService={initialService} />
    </>
  );
}
