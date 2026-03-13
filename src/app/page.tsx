import { Hero } from "@/components/hero";
import { ProjectShowcase } from "@/components/ui/project-showcase";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="noise" />
      <Navbar />
      <Hero />
      <ProjectShowcase />
      <About />
      <Footer />
    </main>
  );
}
