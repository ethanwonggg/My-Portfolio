import { Hero } from "@/components/hero";
import { ProjectShowcase } from "@/components/ui/project-showcase";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="noise" />
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[20%] right-[-10%] w-[700px] h-[700px] rounded-full blur-[140px] opacity-[0.06] bg-[oklch(0.6_0.15_270)]" />
        <div className="absolute top-[60%] left-[-15%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.04] bg-[oklch(0.6_0.12_200)]" />
        <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.03] bg-[oklch(0.7_0.1_330)]" />
      </div>
      <Navbar />
      <Hero />
      <ProjectShowcase />
      <About />
      <Footer />
    </main>
  );
}
