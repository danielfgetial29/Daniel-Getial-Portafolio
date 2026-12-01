export default function SectionHeader({ index, label, title }) {
  return (
    <header className="mb-12">
      <p className="mono-label">
        {index} / {label}
      </p>
      <h2 className="mt-3 font-display text-4xl font-extrabold md:text-5xl">{title}</h2>
    </header>
  );
}
