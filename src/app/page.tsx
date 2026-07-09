import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex flex-col w-full min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Journey />
      <Projects />
      <Achievements />
      <Contact />
      
      <footer className="py-8 text-center border-t border-[var(--color-glass-border)] text-foreground/60 text-sm">
        <p>&copy; {new Date().getFullYear()} Subhojit Ghosh. All rights reserved.</p>
      </footer>
    </main>
  );
}
