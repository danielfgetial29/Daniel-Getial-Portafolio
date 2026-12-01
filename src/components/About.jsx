import { profile, quotes, skills } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader index="03" label="Frases y valores" title="Sobre mí" />
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="text-lg text-muted-foreground">{profile.about}</p>
          <div className="mt-8 space-y-5">
            {skills.map((s) => (
              <div key={s.group}>
                <p className="mono-label">{s.group}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="chip font-mono">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {quotes.map((q, i) => (
            <blockquote
              key={q}
              className="glass rounded-2xl p-6 font-display text-xl font-semibold"
              style={{ transform: `rotate(${(i - 1) * 1.5}deg)`, marginLeft: `${i * 1.5}rem` }}
            >
              <span className="text-accent">“</span>
              {q}
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
