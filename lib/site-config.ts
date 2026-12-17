export const siteConfig = {
  name: "KineFem Chile",
  shortName: "KineFem",
  url: "https://kinefemchile.cl",
  description:
    "Kinesiología integral para la mujer y la familia en Providencia, a domicilio y online: piso pélvico, embarazo, postparto, rehabilitación física, kinesiología respiratoria, adulto mayor, estimulación temprana, dermatofuncional y masoterapia.",
  phone: "+56933709683",
  phoneDisplay: "+56 9 3370 9683",
  email: "giannioviedoo@gmail.com",
  address: "Av. Nueva Providencia 2250",
  commune: "Providencia",
  region: "Región Metropolitana",
  mapsUrl: "https://www.google.com/maps?cid=3166935541440915615",
  reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJVVsgkorPYpYRnyglhhg38ys",
  instagram: "https://www.instagram.com/kinefemchile/",
  facebook: "https://www.facebook.com/KinefemChile",
  youtube: "https://www.youtube.com/kinefemchile/",
  hoursWeekday: "Lunes a viernes, de 9:00 a 19:00",
  hoursSaturday: "Sábado, de 9:00 a 18:00",
  founder: "Catherine Mickman",
  whatsappMessage: "Hola, KineFem. Quisiera solicitar una hora.",
} as const;

export const WHATSAPP_URL = `https://wa.me/${siteConfig.phone.replace("+", "")}?text=${encodeURIComponent(
  siteConfig.whatsappMessage
)}`;

export const WHATSAPP_URL_NO_PREFILL = `https://wa.me/${siteConfig.phone.replace("+", "")}`;

export const NAV_LINKS = [
  { href: "/servicios", label: "Tratamientos" },
  { href: "/modalidades-de-atencion", label: "Modalidades" },
  { href: "/quienes-somos", label: "Equipo" },
  { href: "/blog", label: "Noticias" },
  { href: "/contacto", label: "Contacto" },
] as const;
