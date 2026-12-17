import type { Metadata } from "next";
import Link from "next/link";
import { BookBar } from "@/components/BookBar";
import { CATEGORIES, getService } from "@/lib/services";

export const metadata: Metadata = {
  title: "Tratamientos de kinesiología",
  description:
    "Nueve tratamientos de kinesiología para la mujer y la familia: piso pélvico, embarazo, postparto, rehabilitación física, respiratoria, adulto mayor, estimulación temprana, dermatofuncional y masoterapia.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <section className="sec first">
        <div className="wrap">
          <div className="pn l hp c">
            <span className="kicker">Tratamientos</span>
            <h1>
              Kinesiología con <em>enfoque integral</em>
            </h1>
            <p className="lead">
              Acompañamos a mujeres y familias en cada etapa: salud pélvica, embarazo, postparto, rehabilitación y bienestar. Cada atención
              parte por escuchar y evaluar tus necesidades para proponer un plan individual.
            </p>
          </div>
        </div>
      </section>

      {CATEGORIES.map((cat) => (
        <section className="sec" key={cat.id}>
          <div className="wrap open">
            <div className="head">
              <span className="kicker">{cat.kicker}</span>
              <h2>
                {cat.titleLead} <em>{cat.titleEm}</em>
              </h2>
              <p>{cat.intro}</p>
            </div>
            <div className="pcards">
              {cat.slugs.map((slug) => {
                const s = getService(slug);
                if (!s) return null;
                return (
                  <Link className="pcard" href={`/servicios/${s.slug}`} key={s.slug}>
                    <img src={s.cardImage} alt={s.imageAlt} loading="lazy" width={640} height={427} />
                    <span>{s.title}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="sec last">
        <div className="wrap">
          <BookBar
            titleLead="¿No sabes por dónde"
            titleEm="comenzar?"
            text="Escríbenos contando tus síntomas y objetivos, o reserva una evaluación kinesiológica integral. Te orientamos para elegir el tratamiento y la modalidad adecuados."
          />
        </div>
      </section>
    </>
  );
}

