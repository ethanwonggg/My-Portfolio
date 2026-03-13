"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center max-w-2xl mx-auto px-6">
      {/* Subtle gradient accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="relative space-y-6">
        <div
          className={`transition-all duration-700 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-4">
            Portfolio
          </p>
        </div>

        <h1
          className={`font-[family-name:var(--font-heading)] text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] transition-all duration-700 delay-100 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          Hey, I&apos;m{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground/80 to-muted-foreground">
            Ethan Wong
          </span>
        </h1>

        <p
          className={`text-muted-foreground text-lg sm:text-xl max-w-md leading-relaxed transition-all duration-700 delay-200 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          I design and build software that people actually want to use.
          Computer science student at Monash, driven by creativity, clean
          design, and solving problems that matter.
        </p>

        <div
          className={`flex items-center gap-4 pt-4 transition-all duration-700 delay-300 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
          >
            View my work
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          <a
            href="#contact"
            className="text-muted-foreground text-sm hover:text-foreground transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-6 flex items-center gap-2 text-muted-foreground/50 transition-all duration-700 delay-500 ease-out ${mounted ? "opacity-100" : "opacity-0"}`}
      >
        <div className="w-px h-8 bg-muted-foreground/30 animate-pulse" />
        <span className="text-xs tracking-widest uppercase">Scroll</span>
      </div>
    </section>
  );
}
