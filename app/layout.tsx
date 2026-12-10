import type { Metadata, Viewport } from "next";
import "./globals.css";
import Wallpaper from "@/components/xp/Wallpaper";
import Taskbar from "@/components/xp/Taskbar";
import DesktopIcons from "@/components/xp/DesktopIcons";
import LoginScreen from "@/components/xp/LoginScreen";
import DesktopShell from "@/components/xp/DesktopShell";

// Decide before first paint whether the welcome screen shows, so it never flashes.
const loginScript = `try{if(sessionStorage.getItem("pronoxp:logged-in")!=="1")document.documentElement.dataset.login="pending"}catch(e){}try{if(sessionStorage.getItem("pronoxp:welcome-closed")==="1")document.documentElement.dataset.welcome="closed"}catch(e){}try{var w=localStorage.getItem("pronoxp:wallpaper");if(w==="bridge")document.documentElement.dataset.wallpaper=w}catch(e){}`;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://felipeprono.vercel.app";
const DESCRIPTION =
  "Felipe Prono, Técnico Superior en Desarrollo de Software. Desarrollador full stack con Java/Spring Boot y React/TypeScript: APIs, seguridad, pagos, pruebas automatizadas y despliegue.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Felipe Prono — Desarrollador Full Stack (Java · React)",
    template: "%s | Felipe Prono",
  },
  description: DESCRIPTION,
  keywords: ["Felipe Prono", "desarrollador full stack", "Java", "Spring Boot", "React", "TypeScript", "Santa Fe", "Argentina", "portfolio"],
  authors: [{ name: "Felipe Prono" }],
  creator: "Felipe Prono",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Felipe Prono",
    title: "Felipe Prono — Desarrollador Full Stack (Java · React)",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Felipe Prono — Desarrollador Full Stack (Java · React)",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#245edb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loginScript }} />
      </head>
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <Wallpaper />
        <div className="desktop">
          <div className="fixed left-5 top-5 hidden lg:block">
            <DesktopIcons layout="column" />
          </div>
          <div className="lg:pl-[112px]">{children}</div>
        </div>
        <Taskbar />
        <DesktopShell />
        <LoginScreen />
      </body>
    </html>
  );
}
