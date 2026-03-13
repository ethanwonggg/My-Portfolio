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
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-primary/[0.02] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative space-y-8">
        <div
          className={`transition-all duration-700 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/50 bg-secondary/50 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-muted-foreground text-xs font-medium">Available for opportunities</span>
          </div>
        </div>

        <h1
          className={`font-[family-name:var(--font-heading)] text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-tight leading-[1.08] transition-all duration-700 delay-100 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          Hey, I&apos;m{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground/80 to-muted-foreground">
            Ethan Wong
          </span>
        </h1>

        <p
          className={`text-muted-foreground text-lg sm:text-xl max-w-lg leading-relaxed transition-all duration-700 delay-200 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          I design and build software that people actually want to use.
          Computer science student at Monash, driven by creativity, clean
          design, and solving problems that matter.
        </p>

        <div
          className={`flex items-center gap-4 pt-2 transition-all duration-700 delay-300 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full text-sm font-medium hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
          >
            View my work
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="text-muted-foreground text-sm hover:text-foreground transition-colors px-4 py-3"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div
        className={`absolute bottom-10 left-6 flex items-center gap-2 text-muted-foreground/40 transition-all duration-700 delay-500 ease-out ${mounted ? "opacity-100" : "opacity-0"}`}
      >
        <div className="w-px h-8 bg-muted-foreground/20 animate-pulse" />
        <span className="text-[10px] tracking-[0.2em] uppercase font-medium">Scroll</span>
      </div>
    </section>
  );
}
