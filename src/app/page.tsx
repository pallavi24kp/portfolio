import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-dark-950 text-slate-900 dark:text-slate-100 relative selection:bg-sky-500 selection:text-white">
      {/* Background Subtle Grid Pattern */}
      <div className="fixed inset-0 bg-cyber-grid-light dark:bg-cyber-grid bg-[size:32px_32px] pointer-events-none opacity-40 -z-20" />

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
