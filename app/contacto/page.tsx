import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { siteConfig, WHATSAPP_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos por WhatsApp o correo para coordinar tu hora de kinesiología en KineFem Chile. Consulta en Av. Nueva Providencia 2250, Providencia.",
  alternates: { canonical: "/contacto" },
};

const MAPS_EMBED = "https://www.google.com/maps?cid=3166935541440915615&output=embed";

export default function ContactoPage() {
  return (
    <section className="sec first last">
      <div className="wrap">
        <div className="pn l">
          <div className="contact">
            <div>
              <span className="kicker">Contacto</span>
              <h1>Contacto</h1>
              <p className="lead">Cuéntanos qué necesitas y coordinamos tu hora. Te respondemos por WhatsApp o correo.</p>
              <ul className="cinfo">
                <li>
                  <span className="ib">
                    <Icon name="whatsapp" className="ico" />
                  </span>
                  <div>
                    <small>WhatsApp</small>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li>
                  <span className="ib">
                    <Icon name="mail" />
                  </span>
                  <div>
                    <small>Correo</small>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </div>
                </li>
                <li>
                  <span className="ib">
                    <Icon name="pin" />
                  </span>
                  <div>
                    <small>Consulta en Providencia</small>
                    <a className="v" href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                      {siteConfig.address}, {siteConfig.commune}
                      <span style={{ display: "block", fontWeight: 400, fontSize: 14.5 }}>A pasos del metro Los Leones</span>
                    </a>
                  </div>
                </li>
                <li>
                  <span className="ib">
                    <Icon name="clock" />
                  </span>
                  <div>
                    <small>Horario de atención</small>
                    <span className="v">
                      {siteConfig.hoursWeekday}
                      <span style={{ display: "block", fontWeight: 400, fontSize: 14.5 }}>
                        {siteConfig.hoursSaturday} · Domingo cerrado
                      </span>
                    </span>
                  </div>
                </li>
              </ul>
              <div className="cmapa">
                <iframe
                  src={MAPS_EMBED}
                  title="Ubicación de KineFem Chile en Av. Nueva Providencia 2250, Providencia"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="formcard">
              <h2>Escríbenos</h2>
              <ContactForm />
              <p className="fine">
                ¿Necesitas reservar una hora ahora? Usa el{" "}
                <a href="/agendamiento" style={{ color: "var(--violet)", textDecoration: "underline" }}>
                  formulario de agenda online
                </a>
                . Este formulario no atiende urgencias.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
