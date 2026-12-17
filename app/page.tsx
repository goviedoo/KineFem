import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SERVICES } from "@/lib/services";
import { LATEST_POSTS } from "@/lib/blog";
import { siteConfig, WHATSAPP_URL } from "@/lib/site-config";

const REVIEWS = [
  {
    quote:
      "Destaco especialmente la gran profesionalidad, la excelente atención y la calidad del servicio. Uno se siente muy bien acompañado durante todo el proceso.",
    author: "Pablo M.",
  },
  {
    quote:
      "Súper bien servicio de kinesiología, con sesiones personalizadas según la necesidad. En mi embarazo y trabajo de parto me sentí muy preparada junto con mi esposo.",
    author: "Gabriela B.",
  },
  {
    quote: "Excelente atención, la kine fantástica.",
    author: "Fiorella I.",
  },
];

const ISAPRES = [
  { src: "/images/isapres/banmedica.webp", alt: "Isapre Banmédica" },
  { src: "/images/isapres/colmena.webp", alt: "Isapre Colmena" },
  { src: "/images/isapres/consalud.webp", alt: "Isapre Consalud" },
  { src: "/images/isapres/cruzblanca.webp", alt: "Isapre Cruz Blanca" },
  { src: "/images/isapres/esencial.webp", alt: "Isapre Esencial" },
  { src: "/images/isapres/nuevamasvida.webp", alt: "Isapre Nueva Masvida" },
  { src: "/images/isapres/vidatres.webp", alt: "Isapre Vida Tres" },
];

const FAQS = [
  {
    q: "¿Cómo sé qué tratamiento necesito?",
    a: "Puedes revisar la información de cada tratamiento o escribirnos contando tus síntomas y objetivos. Te orientamos para comenzar con una evaluación profesional. Si tienes dudas, también puedes reservar una evaluación kinesiológica integral y definir el enfoque en la consulta.",
  },
  {
    q: "¿Cómo es la primera atención?",
    a: "La kinesióloga conversa contigo sobre tus antecedentes, necesidades y objetivos. Según el motivo de consulta, realiza una evaluación y te explica las alternativas de atención. Cualquier evaluación física requiere tu consentimiento.",
  },
  {
    q: "¿Dónde atienden?",
    a: "En nuestra consulta de Av. Nueva Providencia 2250, Providencia, a pasos del metro Los Leones. También atendemos a domicilio en varias comunas de Santiago y en la V Región, y con rehabilitación online.",
  },
  {
    q: "¿Cómo solicito una hora?",
    a: "Puedes reservar online en la sección Agendar hora del sitio: eliges día, horario, tratamiento y modalidad. También puedes escribirnos al WhatsApp +56 9 3370 9683. Te confirmamos la disponibilidad por WhatsApp o correo.",
  },
];

const INSTA_IMAGES = [
  { src: "/images/site/sala-kinesiologia.webp", alt: "Sala de kinesiología de KineFem en Providencia" },
  { src: "/images/site/sesion-camilla.webp", alt: "Sesión de kinesiología en camilla" },
  { src: "/images/site/domicilio-embarazo.webp", alt: "Atención kinésica a domicilio para una embarazada" },
  { src: "/images/site/lectura-consejos.webp", alt: "Consejos de salud de KineFem" },
  { src: "/images/site/masoterapia-espalda.webp", alt: "Masoterapia de espalda" },
  { src: "/images/site/estimulacion-guagua.webp", alt: "Estimulación temprana para una guagua" },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${siteConfig.url}/images/site/hero-catherine.webp`,
    logo: `${siteConfig.url}/images/site/icono.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: siteConfig.commune,
      addressRegion: siteConfig.region,
      addressCountry: "CL",
    },
    areaServed: ["Providencia", "Ñuñoa", "Las Condes", "Lo Barnechea", "Macul", "Santiago", "Peñalolén", "Región de Valparaíso"],
    founder: { "@type": "Person", name: siteConfig.founder, jobTitle: "Kinesióloga" },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "09:00", closes: "18:00" },
    ],
    sameAs: [siteConfig.instagram, siteConfig.facebook, siteConfig.youtube],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="sec first">
        <div className="wrap">
          <div className="pn l hp">
            <div>
              <span className="kicker">Kinesiología en Providencia</span>
              <h1>
                Kinesiología para <em>la mujer y la familia</em>
              </h1>
              <p className="lead">
                Te acompañamos en el embarazo, el postparto, la salud pélvica y la rehabilitación, con una evaluación pensada para ti. En
                consulta, a domicilio y online.
              </p>
              <div className="hero-actions">
                <Link className="btn" href="/agendamiento">
                  Agendar hora online
                  <Icon name="calendar" />
                </Link>
                <a className="btn ghost" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Escribir por WhatsApp
                  <Icon name="whatsapp" />
                </a>
              </div>
            </div>
            <img
              src="/images/site/hero-catherine.webp"
              alt="Kinesióloga de KineFem Chile en la consulta de Providencia"
              width={860}
              height={573}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Modalidades strip */}
      <section className="sec tight" aria-label="Dónde atendemos">
        <div className="wrap">
          <div className="pn v strip">
            <Link href="/modalidades-de-atencion">
              <Icon name="pin" />
              <span>
                <span className="t">En consulta</span>
                Providencia, metro Los Leones
              </span>
            </Link>
            <Link href="/modalidades-de-atencion">
              <Icon name="home" />
              <span>
                <span className="t">A domicilio</span>
                Varias comunas de Santiago
              </span>
            </Link>
            <Link href="/modalidades-de-atencion">
              <Icon name="video" />
              <span>
                <span className="t">Online</span>
                Rehabilitación por videollamada
              </span>
            </Link>
            <Link href="/modalidades-de-atencion">
              <Icon name="pin" />
              <span>
                <span className="t">V Región</span>
                También atendemos ahí
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Tratamientos */}
      <section className="sec">
        <div className="wrap open">
          <div className="head">
            <span className="kicker">Tratamientos</span>
            <h2>
              Cada necesidad tiene <em>su propio camino</em>
            </h2>
          </div>
          <div className="tcards">
            {SERVICES.map((s) => (
              <Link className="tcard" href={`/servicios/${s.slug}`} key={s.slug}>
                <img src={s.cardImage} alt="" loading="lazy" width={96} height={96} />
                <span className="nm">{s.title}</span>
              </Link>
            ))}
          </div>
          <div className="ver-todos">
            <Link className="btn o" href="/servicios">
              Ver todos los tratamientos
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quiénes somos */}
      <section className="sec">
        <div className="wrap">
          <div className="pn v about">
            <img
              src="/images/site/catherine-retrato.webp"
              alt="Catherine Mickman, kinesióloga, directora y fundadora de KineFem Chile"
              loading="lazy"
              width={600}
              height={480}
            />
            <div>
              <span className="kicker">Quiénes somos</span>
              <h2>
                La salud de la mujer merece <em>una mirada integral</em>
              </h2>
              <p>
                Catherine Mickman, kinesióloga, fundó KineFem Chile para acompañar a las mujeres en cada etapa: embarazo, postparto, salud
                pélvica y rehabilitación. Cada atención parte por escucharte.
              </p>
              <Link className="link" href="/quienes-somos">
                Conoce al equipo
                <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Isapres */}
      <section className="sec">
        <div className="wrap open">
          <div className="head c">
            <h2>
              Trabajamos con <em>todas las isapres</em>
            </h2>
            <p>Puedes pedir el reembolso de tus atenciones según la cobertura de tu plan.</p>
          </div>
          <div className="isapres">
            {ISAPRES.map((i) => (
              <img key={i.alt} src={i.src} alt={i.alt} loading="lazy" height={28} />
            ))}
          </div>
        </div>
      </section>

      {/* Reseñas */}
      <section className="sec">
        <div className="wrap">
          <div className="pn l">
            <div className="head row">
              <div>
                <span className="kicker">Reseñas en Google</span>
                <h2>
                  Lo que dicen <em>quienes nos conocen</em>
                </h2>
              </div>
              <a className="link" href={siteConfig.reviewUrl} target="_blank" rel="noopener noreferrer">
                Deja tu reseña
                <Icon name="arrow" />
              </a>
            </div>
            <div className="revs">
              {REVIEWS.map((r) => (
                <figure className="rev" key={r.author}>
                  <span className="st" aria-label="5 estrellas">
                    ★★★★★
                  </span>
                  <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption>{r.author} · reseña en Google</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Noticias */}
      <section className="sec">
        <div className="wrap open">
          <div className="head">
            <span className="kicker">Noticias</span>
            <h2>
              Lo último de <em>KineFem</em>
            </h2>
          </div>
          <div className="posts kf3-tres">
            {LATEST_POSTS.map((p) => (
              <Link className="tcard" href={`/blog/${p.slug}`} key={p.slug}>
                <img src={p.image} alt="" loading="lazy" width={104} height={104} />
                <span>
                  <span className="meta">
                    {p.category} · {p.dateLabel}
                  </span>
                  <span className="nm">{p.title}</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="pag">
            <Link className="link" href="/blog">
              Ver todas las noticias
              <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      {/* Instagram */}
      <section className="sec" id="instagram">
        <div className="wrap">
          <div className="pn v kf-ig-b">
            <div>
              <span className="kicker">Instagram</span>
              <div className="kf-ig-perfil">
                <span className="ig-av" aria-hidden="true">
                  KF
                </span>
                <div>
                  <span className="u">@kinefemchile</span>
                  <span className="s">En Instagram</span>
                </div>
              </div>
              <h2>
                Consejos y novedades <em>cada semana</em>
              </h2>
              <p>Ejercicios, mitos de piso pélvico, embarazo y lo que pasa en la consulta.</p>
              <a className="btn w" href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">
                Seguir en Instagram
                <Icon name="instagram" />
              </a>
            </div>
            <div className="kf-ig-grid">
              {INSTA_IMAGES.map((img) => (
                <a key={img.src} href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label={img.alt}>
                  <img src={img.src} alt={img.alt} loading="lazy" width={300} height={300} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="sec last">
        <div className="wrap open faqgrid">
          <div>
            <div className="head">
              <span className="kicker">Preguntas frecuentes</span>
              <h2>
                Resolvamos <em>tus dudas</em>
              </h2>
            </div>
            <div className="faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>
                    <h3 className="q">{f.q}</h3>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="cta-card">
            <h2>
              ¿Coordinamos <em>tu hora?</em>
            </h2>
            <p>Reserva online el día y horario que te acomoden, o escríbenos y te ayudamos a elegir el tratamiento y la modalidad.</p>
            <div className="hero-actions">
              <Link className="btn w" href="/agendamiento">
                Agendar hora online
                <Icon name="calendar" />
              </Link>
              <a className="btn w-outline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                WhatsApp
                <Icon name="whatsapp" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
