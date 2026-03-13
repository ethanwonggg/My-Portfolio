import { Palette, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Lightbulb,
    title: "Creative Problem Solving",
    description:
      "I start with what people actually need, then work backwards to the code. Understanding the user is where the best solutions come from.",
  },
  {
    icon: Palette,
    title: "Design + Code",
    description:
      "I care about how things look and feel, not just how they work. Clean interfaces, tight typography, and polished interactions.",
  },
  {
    icon: Rocket,
    title: "Always Learning",
    description:
      "From game dev to Chrome extensions to desktop apps, I'm always picking up new tools and pushing into unfamiliar territory.",
  },
];

export function About() {
  return (
    <section id="about" className="max-w-2xl mx-auto px-6 py-24">
      <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
        About
      </h2>

      <div className="space-y-6 mb-16">
        <p className="text-foreground/90 text-lg leading-relaxed">
          I&apos;m a computer science student at Monash University with a
          thing for building software that looks good and solves real
          problems. I care a lot about what users actually need, not just
          what&apos;s technically interesting, and I tend to gravitate towards
          projects where I can blend code with design.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Outside of uni I&apos;m usually picking up new technologies,
          experimenting with game development, or building tools that scratch
          my own itch. I like working across the full stack, from the
          architecture down to the pixel-level details.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="group p-5 rounded-xl border border-border/50 bg-card/50 hover:bg-secondary/50 transition-all duration-300"
          >
            <item.icon className="w-5 h-5 text-muted-foreground mb-3 group-hover:text-foreground transition-colors" />
            <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium mb-1">
              {item.title}
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
