import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import Orbits from "./Orbits";

export default function Contact() {
  return (
    <section id="contacto" className="relative overflow-hidden px-6 py-32">
      <Orbits className="pointer-events-none absolute left-1/2 top-1/2 w-[900px] -translate-x-1/2 -translate-y-1/2 text-line" />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="mono-label">05 / Contacto</p>
        <h2 className="mt-4 font-display text-5xl font-extrabold md:text-7xl">
          ¿Construimos algo<span className="text-accent">?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-muted-foreground">
          Abierto a nuevas oportunidades, colaboraciones y proyectos.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-accent">
            Escríbeme <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
            LinkedIn
          </a>
          <a href={profile.cv} download className="btn-ghost">
            Descargar CV
          </a>
        </div>
        <p className="mono-label mt-8">
          {profile.location} ·{" "}
          <a href={`tel:${profile.phoneHref}`} className="transition-colors hover:text-glow">
            {profile.phone}
          </a>
        </p>
      </div>
      <footer className="mono-label relative mx-auto mt-28 flex max-w-6xl justify-between border-t border-line pt-6">
        <span>
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <span>Descubrir / Diseñar / Construir / Lanzar</span>
      </footer>
    </section>
  );
}
