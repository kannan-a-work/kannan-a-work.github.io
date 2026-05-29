import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { profile } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-content px-6">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border py-8">
        <p className="text-center font-mono text-xs text-muted">
          Built with Next.js &amp; Tailwind by {profile.name} · © {" "}
          {/* year is hardcoded to keep the page fully static */}
          2026
        </p>
      </footer>
    </>
  );
}
