# KineFem Chile — Sitio web

Sitio web de **KineFem Chile** (kinesiología para la mujer y la familia en Providencia), construido con el mismo stack que `web-datalexia` e incorporando un módulo de **agendamiento de horas** y un **chatbot** de orientación en salud femenina.

## Stack

- **Next.js 16.3.3** (App Router, Turbopack) + **React 19.2.8** + **TypeScript 5**
- **Tailwind CSS 4.3.3** + CSS propio del tema (clases del sitio original: `.wrap`, `.pn`, `.hp`, `.tcards`, `.pcards`, etc.)
- **Prisma 6** con **SQLite** en desarrollo (exportable a **MySQL** para Hostinger)
- Tipografía **Manrope** (variable local `app/fonts/Manrope-Variable.woff2`, pesos 200–800; sin llamadas a Google Fonts en build)
- Node.js **22.x** (recomendado; local funciona también con 24)
- Google Calendar API (`googleapis`), SMTP (`nodemailer`), LLM compatible con OpenAI (`fetch`)

## Funcionalidades

### Sitio público

- **Inicio** (`/`): hero, accesos rápidos, tratamientos, sobre Catherine, isapres, reseñas de Google, últimos artículos, Instagram, FAQ y CTA.
- **Servicios** (`/servicios`, `/servicios/[slug]`): 9 tratamientos con descripción, beneficios, modalidad, FAQ y agenda directa.
- **Modalidades de atención** (`/modalidades-de-atencion`): consulta en Providencia, domicilio por comuna y online.
- **Quiénes somos** (`/quienes-somos`), **Contacto** (`/contacto`), **Privacidad** (`/privacidad`).
- **Blog** (`/blog`, `/blog/[slug]`): 13 artículos en `lib/blog.ts`.
- **Newsletter** en el pie de página → `POST /api/newsletter` (modelo `Subscriber`).
- **WhatsApp** flotante (`+56 9 3370 9683`), SEO (`sitemap.xml`, `robots.txt`, Open Graph, JSON-LD).

### Agendamiento de horas

- Página `/agendamiento` (`components/BookingClient.tsx`):
  - Sesiones de **60 minutos**, grilla de lunes a viernes 9:00–19:00 (inicio último bloque 18:00) y sábados 9:00–18:00 (último bloque 17:00), hora de Chile.
  - Selección de tratamiento (`BOOKING_SERVICES`), modalidad (`BOOKING_MODALITIES`: Consulta en Providencia / Domicilio / Online) y comuna cuando corresponde.
  - Disponibilidad en vivo: `GET /api/calendar/busy?date=YYYY-MM-DD` combina Google Calendar (free/busy) + horas ya reservadas en la base de datos.
  - Reserva: `POST /api/agendamiento` valida datos, consentimiento, honeypot, bloqueo de horas pasadas y conflictos; guarda la cita como `pending`, envía correos por SMTP (paciente + aviso interno) e intenta crear el evento en Google Calendar.
- Hora de Chile centralizada en `lib/scheduling.ts` (`slotsForDate`, `chileLocalToUtc`, `isSlotPast`, `formatDateEs`).
- `EXTERNAL_SERVICES_DISABLED=1` desactiva envíos reales a Calendar/SMTP (útil en pruebas).

### Chatbot "KineFem"

- Widget flotante (`components/ChatWidget.tsx`) sobre el botón de WhatsApp; también se abre con el evento `kf-open-chat`.
- Backend `POST /api/chat-kinefem`:
  - Base de conocimiento local (`lib/knowledge.ts`) con búsqueda por relevancia; responde sin consumir LLM cuando hay coincidencia fuerte o saludos.
  - LLM compatible con OpenAI (`lib/llm.ts`), con contexto RAG de la base de conocimiento.
  - Detecta **señales de urgencia** (`hasUrgencySignals`) y responde con derivación inmediata a urgencias (no diagnostica ni indica tratamiento).
  - Límites: mensaje ≤ 500 caracteres, historial ≤ 12 ítems, rate limit 12 consultas/minuto y 200/día por IP (`lib/rate-limit.ts`).
  - Healthcheck: `GET /api/chat-kinefem?ping=1` (con `LLM_PING_SECRET` opcional vía `&token=` para detalle del proveedor).

### Panel administrador (`/admin`)

- Protegido por `proxy.ts` con cookie JWT `kf_admin_session` (`jose`) y secreto `SESSION_SECRET` (≥ 32 caracteres).
- `/admin/login` → login con usuario y contraseña (bcrypt).
- `/admin/agendamientos`: listado con filtros (búsqueda, fecha, estado, tratamiento), cambio de estado (`pending`/`confirmed`/`cancelled`), confirmación con correo + evento Calendar, cancelación que libera el bloque, eliminación y exportación CSV.
- `/admin/contactos`: mensajes del formulario de contacto + exportación CSV.
- `/admin/cambiar-password`: cambio obligatorio en el primer ingreso (`mustChangePassword`).
- APIs: `/admin/api/auth/{login,logout,change-password}`, `GET/POST /api/agendamiento`, `PATCH/DELETE /api/admin/agendamientos/[id]`, `GET/POST /api/contact`.

### Usuario semilla del panel

`prisma/seed.ts` crea el administrador:

- Usuario: `kinefem`
- Contraseña temporal: valor de `SEED_ADMIN_PASSWORD` o, si no está definida, `Kinefem2026!`
- `mustChangePassword: true`: el primer ingreso obliga a cambiarla.

```bash
npm run db:seed
```

> En producción defina `SEED_ADMIN_PASSWORD` antes de ejecutar el seed y cambie la contraseña en el primer acceso.

## Puesta en marcha local

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
copy .env.example .env   # PowerShell: Copy-Item .env.example .env
# Completar credenciales reales (no subir .env al repositorio)

# 3. Generar cliente Prisma y crear la base SQLite
npm run db:generate
npm run db:push

# 4. Crear usuario administrador
npm run db:seed

# 5. Desarrollo
npm run dev
# http://localhost:3000
```

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `DATABASE_URL` | `file:./dev.db` local; `mysql://...` en Hostinger |
| `SESSION_SECRET` | Firma del JWT del panel admin (mínimo 32 caracteres) |
| `GOOGLE_CALENDAR_ID` | Calendario de destino para los eventos de las horas |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | JSON de cuenta de servicio en base64 (una línea) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Envío de correos de confirmación y avisos |
| `APPOINTMENT_NOTIFY_EMAIL` | Buzón que recibe avisos de nuevas reservas y contactos |
| `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL` | Proveedor LLM compatible con OpenAI |
| `LLM_TIMEOUT_MS`, `LLM_MAX_OUTPUT_TOKENS` | Ajustes de la llamada al modelo |
| `LLM_PING_SECRET` | Opcional: protege el detalle del healthcheck del chatbot |
| `EXTERNAL_SERVICES_DISABLED` | `1` desactiva Calendar/SMTP reales (pruebas) |
| `SEED_ADMIN_PASSWORD` | Contraseña temporal del usuario semilla (opcional) |

Las credenciales de Calendar, SMTP y LLM son las mismas configuradas en `web-datalexia`; no se imprimen ni se versionan.

## Scripts

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build (`scripts/hostinger-build.mjs`; local SQLite → `next build`, MySQL → `next build --webpack`) |
| `npm start` | Servidor de producción (`scripts/hostinger-start.mjs`) |
| `npm run lint` | ESLint |
| `npm run db:generate` / `db:push` / `db:migrate` | Prisma |
| `npm run db:seed` | Crea el administrador inicial |
| `npm run db:studio` | Prisma Studio |
| `npm run hostinger:build` / `hostinger:start` | Alias para despliegue en Hostinger |

## Despliegue en Hostinger

1. Crear una base de datos MySQL en hPanel y copiar la cadena `mysql://usuario:clave@host:3306/basededatos` en `DATABASE_URL` (variables de entorno de la app, nunca en el repositorio).
2. Definir `SESSION_SECRET` nuevo (64 hex), credenciales SMTP, `GOOGLE_SERVICE_ACCOUNT_JSON`, `GOOGLE_CALENDAR_ID`, `LLM_*`, y `SEED_ADMIN_PASSWORD` si se ejecutará el seed.
3. `npm install` y `npm run build`: el script detecta `mysql://`, cambia temporalmente el provider de Prisma a `mysql`, ejecuta `prisma generate` + `db push`, compila con `next build --webpack` y restaura `schema.prisma` a `sqlite`.
4. Ejecutar `npx prisma db seed` (o `npm run db:seed`) una vez para crear el administrador en MySQL.
5. Iniciar con `npm start` (el runner de Hostinger inicia con `node scripts/hostinger-start.mjs`; `instrumentation.ts` neutraliza el stdin roto del runner para Prisma).

## Estructura

```
app/
  layout.tsx, page.tsx, globals.css, not-found.tsx, robots.ts, sitemap.ts
  agendamiento/  servicios/  modalidades-de-atencion/  quienes-somos/  contacto/  blog/  privacidad/
  admin/         (login, agendamientos, contactos, cambiar-password, api/auth/*)
  api/           (agendamiento, admin/agendamientos/[id], calendar/busy, chat-kinefem, contact, newsletter)
components/      Header, Footer, SiteChrome, BookingClient, ChatWidget, ContactForm, NewsletterForm, WhatsAppFab, BookBar, AdminLayout, Icon
lib/             prisma, site-config, services, scheduling, calendar, email, llm, knowledge, blog, auth, rate-limit
prisma/          schema.prisma, seed.ts, dev.db
public/images/   site, tratamientos, isapres, blog
scripts/         hostinger-build.mjs, hostinger-start.mjs
proxy.ts         Protección de rutas /admin
```
