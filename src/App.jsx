import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Process from "@/components/Process";
import Contact from "@/components/Contact";

export default function App() {
  return (
    <main className="grain min-h-screen">
      <Nav />
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Process />
      <Contact />
    </main>
  );
}
