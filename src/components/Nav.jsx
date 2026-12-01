import { navItems } from "@/data/portfolio";

export default function Nav() {
  return (
    <nav className="glass fixed left-1/2 top-4 z-50 flex -translate-x-1/2 gap-1 rounded-full p-1.5">
      {navItems.map((i) => (
        <a
          key={i.id}
          href={`#${i.id}`}
          className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground sm:px-4 sm:text-sm"
        >
          {i.label}
        </a>
      ))}
    </nav>
  );
}
