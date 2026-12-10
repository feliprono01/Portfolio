import Link from "next/link";
import Icon from "@/components/xp/Icon";
import TitleBar from "@/components/xp/TitleBar";

export const metadata = {
  title: "No se encuentra la página",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="grid min-h-[calc(100vh-var(--taskbar-h)-48px)] place-items-center max-md:min-h-[calc(100vh-var(--taskbar-h))] max-md:px-4">
      <div className="xp-window w-full max-w-[460px]" role="alertdialog" aria-labelledby="nf-title" aria-describedby="nf-desc">
        <TitleBar icon="error" title="C:\Felipe" maximizable={false} />
        <main id="contenido" tabIndex={-1} className="p-5">
          <div className="flex gap-4">
            <Icon name="error" size={40} />
            <div>
              <h1 id="nf-title" className="m-0 text-[16px]">
                No se encuentra la página.
              </h1>
              <p id="nf-desc" className="m-0 mt-2 text-[14.5px]">
                Compruebe que la dirección sea correcta e inténtelo de nuevo, o vuelva al escritorio.
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap justify-end gap-2">
            <Link href="/proyectos" className="xp-btn">
              Ver proyectos
            </Link>
            <Link href="/" className="xp-btn xp-btn--default">
              Aceptar
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
