import { ArrowUpRight, UserRound } from "lucide-react";
import { profile } from "@/data/portfolio";
import Orbits from "./Orbits";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-16">
      <div className="horizon" aria-hidden />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div className="animate-rise">
          <span className="chip">
            <span className="dot" /> {profile.role}
          </span>
          <p className="mt-8 font-display text-3xl font-medium md:text-4xl">
            {profile.greeting}{" "}
            <span className="inline-block animate-wave">👋</span>
          </p>
          <h1
            className="glitch mt-2 font-display text-6xl font-extrabold leading-none md:text-8xl"
            data-t={profile.name}
          >
            {profile.name}
          </h1>
          <div className="mt-3 h-[3px] w-40 bg-gradient-accent" />
          <p className="mt-8 max-w-md text-muted-foreground">{profile.bio}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#proyectos" className="btn-accent">
              Mis proyectos <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#contacto" className="btn-ghost">
              Contáctame
            </a>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <Orbits className="absolute inset-[-20%] h-[140%] w-[140%] text-line" />
          {!profile.photo}
          <div className="absolute inset-[22%] grid place-items-center rounded-full bg-panel ring-gradient">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.fullName}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <UserRound
                className="h-1/2 w-1/2 text-accent-warm"
                strokeWidth={1.5}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
