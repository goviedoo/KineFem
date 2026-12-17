import Link from "next/link";
import { siteConfig, WHATSAPP_URL } from "@/lib/site-config";
import { Icon } from "./Icon";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div>
            <Link className="logo" href="/" aria-label="KineFem Chile">
              <span className="sr">KineFem Chile</span>
            </Link>
            <ul className="ft-datos">
              <li>
                <Icon name="pin" className="fi" />
                <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {siteConfig.address}, {siteConfig.commune}
                  <span>A pasos del metro Los Leones</span>
                </a>
              </li>
              <li>
                <Icon name="video" className="fi" />
                <Link href="/modalidades-de-atencion">
                  Atención online
                  <span>Rehabilitación por videollamada</span>
                </Link>
              </li>
              <li>
                <Icon name="pin" className="fi" />
                <Link href="/modalidades-de-atencion">
                  También en la V Región
                  <span>Región de Valparaíso</span>
                </Link>
              </li>
              <li>
                <Icon name="home" className="fi" />
                <Link href="/modalidades-de-atencion">
                  Atención a domicilio
                  <span>Providencia, Ñuñoa, Las Condes y otras comunas</span>
                </Link>
              </li>
              <li>
                <Icon name="clock" className="fi" />
                <span>
                  Lunes a viernes, de 9:00 a 19:00
                  <span>Sábado, de 9:00 a 18:00</span>
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h4>Escríbenos</h4>
            <ul className="ft-datos">
              <li>
                <Icon name="whatsapp" className="fi lleno" />
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <Icon name="mail" className="fi" />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                <Icon name="calendar" className="fi" />
                <Link href="/agendamiento">Agendar hora online</Link>
              </li>
            </ul>
            <div className="ft-redes">
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de KineFem Chile">
                <Icon name="instagram" />
              </a>
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook de KineFem Chile">
                <Icon name="facebook" />
              </a>
              <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube de KineFem Chile">
                <Icon name="youtube" />
              </a>
            </div>
          </div>
        </div>
        <div className="ft-news">
          <label htmlFor="nl-email">Consejos de salud en tu correo</label>
          <NewsletterForm />
        </div>
        <div className="ft-bot">
          <span>© {new Date().getFullYear()} KineFem Chile</span>
          <span>
            <Link href="/modalidades-de-atencion">Dónde atendemos</Link> · <Link href="/privacidad">Privacidad</Link> ·{" "}
            <Link href="/agendamiento">Agendar hora</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
