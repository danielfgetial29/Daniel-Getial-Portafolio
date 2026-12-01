import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import Orbits from "./Orbits";

export default function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader index="01" label="Trabajo seleccionado" title="Proyectos" />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => {
          // Si el proyecto trae "href", toda la tarjeta es un enlace.
          const Card = p.href ? "a" : "article";
          const linkProps = p.href ? { href: p.href, target: "_blank", rel: "noreferrer" } : {};
          return (
            <Card
              key={p.title}
              {...linkProps}
              className={`card group ${i % 2 ? "md:translate-y-12" : ""}`}
            >
              <div className="flex items-center justify-between">
                <p className="mono-label">{p.tag}</p>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-glow" />
              </div>
              <div className="relative mt-4 grid aspect-[16/9] place-items-center overflow-hidden rounded-xl bg-background">
                {p.image ? (
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                ) : (
                  <>
                    <Orbits className="absolute h-full w-full text-line transition-colors group-hover:text-glow/40" />
                    <span className="h-8 w-1 animate-pulse bg-glow" />
                    <p className="mono-label absolute bottom-3 left-4 text-[10px]">
                      {p.caption ?? "Vista conceptual / sustituir por captura real"}
                    </p>
                  </>
                )}
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              {p.stack && (
                <p className="mono-label mt-5 text-foreground/80">{p.stack.join(" / ")}</p>
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
}
