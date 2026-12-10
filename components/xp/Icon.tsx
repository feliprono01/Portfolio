/**
 * Hand-drawn, XP-flavoured icon set. Flat fills + a light "gloss" shape
 * instead of <linearGradient> so the same icon can repeat on a page
 * without duplicate SVG ids.
 */
export type IconName =
  | "user" | "folder" | "tools" | "cap" | "mail" | "pdf" | "github" | "linkedin"
  | "back" | "forward" | "up" | "check" | "error" | "send" | "server" | "monitor"
  | "database" | "plug" | "spark" | "clipboard" | "doc" | "desktop" | "info" | "globe" | "brace" | "image"
  | "logoff" | "power" | "volume" | "volume-mute" | "restart";

const paths: Record<IconName, JSX.Element> = {
  logoff: (
    <>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#f0a830" stroke="#a5680c" />
      <path d="M13 9h-4v14h4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M14 16h11M21 12l4 4-4 4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  power: (
    <>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#d8392b" stroke="#8f1d14" />
      <path d="M11.5 10.5a8 8 0 1 0 9 0" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M16 7v9" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M5 5h22v6c-7-3-15-3-22 0z" fill="#fff" opacity=".22" />
    </>
  ),
  restart: (
    <>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#3fa63a" stroke="#22701e" />
      <path d="M22.5 12.5a7.5 7.5 0 1 0 1 6" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M23.5 7v6h-6" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 5h22v6c-7-3-15-3-22 0z" fill="#fff" opacity=".22" />
    </>
  ),
  volume: (
    <>
      <path d="M5 12h5l7-6v20l-7-6H5z" fill="#e8e8e8" stroke="#4d5a6e" strokeLinejoin="round" />
      <path d="M21 11a7 7 0 0 1 0 10M24.5 7.5a12 12 0 0 1 0 17" fill="none" stroke="#e8e8e8" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  "volume-mute": (
    <>
      <path d="M5 12h5l7-6v20l-7-6H5z" fill="#e8e8e8" stroke="#4d5a6e" strokeLinejoin="round" />
      <circle cx="24" cy="16" r="5.5" fill="#d8392b" stroke="#fff" />
      <path d="M21.5 13.5l5 5M26.5 13.5l-5 5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  user: (
    <>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#3a7bd5" stroke="#1d4f9c" />
      <circle cx="16" cy="13" r="5.5" fill="#ffe0b8" stroke="#b07a45" />
      <path d="M7 27c1.5-5 5-7.5 9-7.5s7.5 2.5 9 7.5z" fill="#f2f2f2" stroke="#7d8fa8" />
      <path d="M5 5h22v6c-7-3-15-3-22 0z" fill="#fff" opacity=".22" />
    </>
  ),
  folder: (
    <>
      <path d="M3 9a2 2 0 0 1 2-2h7l3 3h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#e8b84a" stroke="#a87b14" />
      <path d="M3 13h26v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#f8d775" stroke="#a87b14" />
      <path d="M4 14h24v3H4z" fill="#fff" opacity=".35" />
    </>
  ),
  tools: (
    <>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#7a8ca5" stroke="#4a5a70" />
      <path d="M9 23l9-9" stroke="#f0f0f0" strokeWidth="4" strokeLinecap="round" />
      <circle cx="21" cy="11" r="5" fill="none" stroke="#f0f0f0" strokeWidth="3" />
      <path d="M21 6v5h5" fill="#7a8ca5" />
      <path d="M5 5h22v6c-7-3-15-3-22 0z" fill="#fff" opacity=".2" />
    </>
  ),
  cap: (
    <>
      <path d="M2 12l14-6 14 6-14 6z" fill="#2f3b52" stroke="#151c2a" />
      <path d="M8 15v6c0 2 3.5 4 8 4s8-2 8-4v-6l-8 3.4z" fill="#46567a" stroke="#151c2a" />
      <path d="M27 13v8" stroke="#e8b84a" strokeWidth="2" />
      <circle cx="27" cy="22" r="1.8" fill="#e8b84a" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="7" width="26" height="18" rx="2" fill="#fdfdfd" stroke="#6b7b95" />
      <path d="M3.5 8l12.5 10L28.5 8" fill="none" stroke="#6b7b95" strokeWidth="1.5" />
      <path d="M3.5 24l9-8M28.5 24l-9-8" stroke="#a3b0c4" />
      <rect x="21" y="9" width="5" height="5" fill="#e8584a" opacity=".9" />
    </>
  ),
  pdf: (
    <>
      <path d="M7 3h13l6 6v20H7z" fill="#fff" stroke="#8a8a8a" />
      <path d="M20 3v6h6" fill="#e6e6e6" stroke="#8a8a8a" />
      <rect x="4" y="15" width="18" height="8" rx="1.5" fill="#c9302c" />
      <text x="13" y="21.4" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff" fontFamily="Tahoma, Verdana, sans-serif">PDF</text>
    </>
  ),
  image: (
    <>
      <path d="M7 3h13l6 6v20H7z" fill="#fff" stroke="#8a8a8a" />
      <rect x="9" y="12" width="15" height="11" fill="#8ec5f0" stroke="#4a7fb0" />
      <path d="M9 23l5-6 4 4 2-2 4 4z" fill="#5aa04a" />
      <circle cx="20" cy="15" r="1.6" fill="#f5d04a" />
    </>
  ),
  github: (
    <>
      <circle cx="16" cy="16" r="13" fill="#24292f" />
      <path
        d="M16 7.5a8.5 8.5 0 0 0-2.7 16.6c.4.1.6-.2.6-.4v-1.5c-2.4.5-2.9-1-2.9-1-.4-1-1-1.3-1-1.3-.8-.5.1-.5.1-.5.9.1 1.3.9 1.3.9.8 1.3 2 1 2.5.7.1-.6.3-1 .6-1.2-1.9-.2-3.9-1-3.9-4.2 0-.9.3-1.7.9-2.3-.1-.2-.4-1.1.1-2.3 0 0 .7-.2 2.3.9a8 8 0 0 1 4.2 0c1.6-1.1 2.3-.9 2.3-.9.5 1.2.2 2.1.1 2.3.5.6.9 1.4.9 2.3 0 3.3-2 4-3.9 4.2.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A8.5 8.5 0 0 0 16 7.5z"
        fill="#fff"
      />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#0a66c2" />
      <circle cx="10.5" cy="10" r="2" fill="#fff" />
      <path d="M8.8 13.5h3.4V24H8.8zM14.5 13.5h3.2V15c.6-1 1.9-1.8 3.6-1.8 3 0 3.9 1.9 3.9 4.7V24h-3.4v-5.5c0-1.4-.3-2.5-1.8-2.5s-2.1 1.1-2.1 2.5V24h-3.4z" fill="#fff" />
    </>
  ),
  back: (
    <>
      <circle cx="16" cy="16" r="13" fill="#3fa63a" stroke="#22701e" />
      <path d="M18 9l-7 7 7 7" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 13a10 10 0 0 1 20 0c-6-3-14-3-20 0z" fill="#fff" opacity=".3" />
    </>
  ),
  forward: (
    <>
      <circle cx="16" cy="16" r="13" fill="#3fa63a" stroke="#22701e" />
      <path d="M14 9l7 7-7 7" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 13a10 10 0 0 1 20 0c-6-3-14-3-20 0z" fill="#fff" opacity=".3" />
    </>
  ),
  up: (
    <>
      <path d="M3 9a2 2 0 0 1 2-2h7l3 3h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#f8d775" stroke="#a87b14" />
      <path d="M16 24V13M11 17l5-5 5 5" fill="none" stroke="#2a8a26" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  check: (
    <>
      <circle cx="16" cy="16" r="13" fill="#3fa63a" stroke="#22701e" />
      <path d="M10 16.5l4 4 8-9" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  error: (
    <>
      <circle cx="16" cy="16" r="13" fill="#d8392b" stroke="#8f1d14" />
      <path d="M11 11l10 10M21 11L11 21" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M6 13a10 10 0 0 1 20 0c-6-3-14-3-20 0z" fill="#fff" opacity=".28" />
    </>
  ),
  info: (
    <>
      <circle cx="16" cy="16" r="13" fill="#2f6fd6" stroke="#1a4594" />
      <circle cx="16" cy="10" r="2" fill="#fff" />
      <path d="M16 14.5v9" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
    </>
  ),
  send: (
    <>
      <path d="M3 15L29 4l-6 24-7-8z" fill="#fdfdfd" stroke="#5b6b85" strokeLinejoin="round" />
      <path d="M16 20l13-16-16 13z" fill="#a9bfe0" stroke="#5b6b85" strokeLinejoin="round" />
    </>
  ),
  server: (
    <>
      <rect x="7" y="3" width="18" height="26" rx="2" fill="#9aa6b8" stroke="#4d5a6e" />
      <rect x="9.5" y="6" width="13" height="4" fill="#3d4757" />
      <rect x="9.5" y="12" width="13" height="4" fill="#3d4757" />
      <circle cx="12" cy="23" r="1.6" fill="#4fd14a" />
      <circle cx="16.5" cy="23" r="1.6" fill="#f5c542" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="26" height="18" rx="2" fill="#d9dee6" stroke="#5b6678" />
      <rect x="5.5" y="6.5" width="21" height="13" fill="#2f6fd6" />
      <path d="M5.5 6.5h21v5c-7-2.5-14-2.5-21 0z" fill="#fff" opacity=".25" />
      <path d="M12 22h8l1.5 5h-11z" fill="#aab3c2" stroke="#5b6678" />
    </>
  ),
  database: (
    <>
      <ellipse cx="16" cy="7" rx="10" ry="4" fill="#ffd36b" stroke="#a5781a" />
      <path d="M6 7v18c0 2.2 4.5 4 10 4s10-1.8 10-4V7c0 2.2-4.5 4-10 4S6 9.2 6 7z" fill="#f2b630" stroke="#a5781a" />
      <path d="M6 13c0 2.2 4.5 4 10 4s10-1.8 10-4M6 19c0 2.2 4.5 4 10 4s10-1.8 10-4" fill="none" stroke="#a5781a" />
    </>
  ),
  plug: (
    <>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#ef8a2c" stroke="#a5520c" />
      <path d="M12 7v6M20 7v6" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M9 13h14v3a7 7 0 0 1-14 0z" fill="#fff" />
      <path d="M16 23v4" stroke="#fff" strokeWidth="2.6" />
    </>
  ),
  spark: (
    <>
      <rect x="3" y="3" width="26" height="26" rx="4" fill="#7a4fc9" stroke="#48288a" />
      <path d="M16 6l2.4 7.6L26 16l-7.6 2.4L16 26l-2.4-7.6L6 16l7.6-2.4z" fill="#fff" />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="5" width="20" height="24" rx="2" fill="#c99757" stroke="#7d5422" />
      <rect x="9" y="8" width="14" height="18" fill="#fff" />
      <rect x="12" y="3" width="8" height="5" rx="1.5" fill="#9aa6b8" stroke="#4d5a6e" />
      <path d="M11 13h10M11 17h10M11 21h6" stroke="#6b7b95" strokeWidth="1.5" />
    </>
  ),
  doc: (
    <>
      <path d="M7 3h13l6 6v20H7z" fill="#fff" stroke="#8a8a8a" />
      <path d="M20 3v6h6" fill="#e6e6e6" stroke="#8a8a8a" />
      <path d="M10 14h12M10 18h12M10 22h8" stroke="#3a7bd5" strokeWidth="1.6" />
    </>
  ),
  desktop: (
    <>
      <rect x="3" y="5" width="26" height="19" rx="2" fill="#3a7bd5" stroke="#1d4f9c" />
      <path d="M3 18c6-4 13-5 26-2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#4caf3f" />
      <rect x="3" y="24" width="26" height="4" rx="1" fill="#2557b8" />
      <rect x="4" y="24.8" width="6" height="2.4" rx="1" fill="#3fa63a" />
    </>
  ),
  globe: (
    <>
      <circle cx="16" cy="16" r="13" fill="#3a8be0" stroke="#1d4f9c" />
      <path d="M9 9c3 1 4 4 2 6s1 5 3 4 3 3 1 6M20 6c-1 3 2 4 4 4s3 4 1 6" fill="none" stroke="#6ccf5a" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  brace: (
    <>
      <path d="M12 5c-3 0-4 1.5-4 4v3c0 2-1 3-3 4 2 1 3 2 3 4v3c0 2.5 1 4 4 4M20 5c3 0 4 1.5 4 4v3c0 2 1 3 3 4-2 1-3 2-3 4v3c0 2.5-1 4-4 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export default function Icon({
  name,
  size = 32,
  className,
  label,
}: {
  name: IconName;
  size?: number;
  className?: string;
  /** Pass only when the icon carries meaning not repeated in text. */
  label?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
