import type { SVGProps } from "react";

export type IconName =
  | "arrow"
  | "calendar"
  | "pin"
  | "mail"
  | "clock"
  | "video"
  | "home"
  | "heart"
  | "check"
  | "chat"
  | "sparkle"
  | "shield"
  | "phone"
  | "users"
  | "activity"
  | "leaf"
  | "send"
  | "instagram"
  | "facebook"
  | "youtube"
  | "whatsapp";

const PATHS: Record<IconName, React.ReactNode> = {
  arrow: <path d="M5 12h13M12 6l6 6-6 6" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2.5M13.5 14H16M8 17h2.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-5.6 7-11.2A7 7 0 0 0 5 9.8C5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="9.8" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="M4 7.5l8 6 8-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="6.5" width="12.5" height="11" rx="3" />
      <path d="M15.5 10.5l5-3v9l-5-3" />
    </>
  ),
  home: (
    <>
      <path d="M4 11.5L12 4l8 7.5" />
      <path d="M6 10v9.5h12V10M10 19.5v-5h4v5" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chat: <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V16A2.5 2.5 0 0 1 4 13.5Z" />,
  sparkle: <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4ZM18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z" />,
  shield: <path d="M12 3.5l7 2.6v5.6c0 4.3-2.9 7.4-7 8.8-4.1-1.4-7-4.5-7-8.8V6.1ZM9 12l2.2 2.2L15.2 10" />,
  phone: <path d="M6.5 3.8h3l1.5 4-2 1.4a11 11 0 0 0 5.8 5.8l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.5 6a2 2 0 0 1 2-2.2Z" />,
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3 19.5c.6-3.4 3-5.2 6-5.2s5.4 1.8 6 5.2M16 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14.6c2 .5 3.2 2 3.5 4.4" />
    </>
  ),
  activity: <path d="M3 12h4l2.2-6.5 4.2 13L15.8 12H21" />,
  leaf: (
    <>
      <path d="M5 19c0-8 4.5-13 14-14 0 9.5-4.6 14-12.5 14H5Z" />
      <path d="M5 19c2.5-5 6-8 11-10.5" />
    </>
  ),
  send: <path d="M20.5 3.5L3.5 10l6.6 2.8 2.8 6.6ZM10.1 12.8l10.4-9.3" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <path
      d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  youtube: (
    <>
      <rect x="2.8" y="5.5" width="18.4" height="13" rx="4" />
      <path d="M10.2 9.2l5 2.8-5 2.8Z" />
    </>
  ),
  whatsapp: (
    <path
      d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.5 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5Zm5.3 13.3c-.2.6-1.2 1.2-1.7 1.2-.4 0-1 .1-3.2-.9-2.6-1.2-4.2-3.9-4.3-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.8-.9c.2-.2.4-.2.6-.1l2 .9c.3.2.4.3.4.4.1.2.1.7-.1 1.2Z"
      fill="currentColor"
      stroke="none"
    />
  ),
};

export function Icon({ name, className = "ico", ...rest }: { name: IconName; className?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false" {...rest}>
      {PATHS[name]}
    </svg>
  );
}
