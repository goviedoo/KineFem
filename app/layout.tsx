import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { siteConfig } from "@/lib/site-config";

// Fuente local (subset latin variable, pesos 200-800): el build es hermético
// y no depende de que el servidor de compilación alcance Google Fonts.
const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  style: "normal",
  display: "swap",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "KineFem Chile | Kinesiología para la mujer y la familia en Providencia",
    template: "%s · KineFem Chile",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "kinesiología Providencia",
    "piso pélvico Santiago",
    "kinesiología embarazo",
    "kinesiología postparto",
    "kinesiología a domicilio",
    "rehabilitación online",
    "KineFem Chile",
    "Catherine Mickman",
  ],
  icons: [{ url: "/images/site/icono.png", type: "image/png" }],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "KineFem Chile | Kinesiología para la mujer y la familia",
    description: siteConfig.description,
    images: [{ url: "/images/site/hero-catherine.webp", alt: "Kinesióloga de KineFem Chile en la consulta de Providencia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "KineFem Chile | Kinesiología para la mujer y la familia",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#53219d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const fontStyle = {
    "--font": `${manrope.style.fontFamily}, "Segoe UI", Arial, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="es-CL" style={fontStyle} className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
