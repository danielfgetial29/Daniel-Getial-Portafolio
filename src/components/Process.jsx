import { process } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Process() {
  return (
    <section id="proceso" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader index="04" label="Método" title="Cómo trabajo" />
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {process.map((s) => (
          <li key={s.n} className="group bg-panel p-8 transition-colors hover:bg-elevated">
            <p className="font-mono text-sm text-glow">{s.n}</p>
            <h3 className="mt-6 font-display text-2xl font-bold">{s.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{s.text}</p>
            <div className="mt-6 h-0.5 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
          </li>
        ))}
      </ol>
    </section>
  );
}
