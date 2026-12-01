import { education, experience, languages } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section id="trayectoria" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader
        index="02"
        label="Experiencia y educación"
        title="Trayectoria"
      />
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          {experience.map((e) => (
            <article key={e.company + e.period} className="card">
              <p className="mono-label">{e.period}</p>
              <h3 className="mt-4 font-display text-2xl font-bold">{e.role}</h3>
              <p className="mt-1 text-sm text-glow">
                {e.company} · {e.place}
              </p>
              <ul className="mt-6 space-y-3">
                {e.points.map((p) => (
                  <li
                    key={p}
                    className="flex gap-3 text-sm text-muted-foreground"
                  >
                    <span className="dot mt-2 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div>
          <p className="mono-label">Educación</p>
          <ol className="mt-6 space-y-8 border-l border-line">
            {education.map((e) => (
              <li key={e.school} className="relative pl-6">
                <span className="dot absolute -left-[3px] top-1.5" />
                <p className="mono-label">{e.period}</p>
                <h3 className="mt-2 font-display text-xl font-bold">
                  {e.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
              </li>
            ))}
          </ol>

          <p className="mono-label mt-12">Idiomas</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {languages.map((l) => (
              <span key={l.name} className="chip font-mono">
                {l.name} · {l.level}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
