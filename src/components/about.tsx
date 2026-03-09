import { Code2, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Engineering",
    description:
      "Building robust, scalable software with modern frameworks and best practices.",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    description:
      "Approaching problems from the user's perspective to ship meaningful solutions.",
  },
  {
    icon: Rocket,
    title: "Shipping",
    description:
      "Moving fast from idea to deployment — prototyping, iterating, and delivering.",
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
          I&apos;m a student and builder with a deep interest in computer
          science, software development, and product management. I love
          turning ideas into real, working products.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Whether it&apos;s designing systems, writing code, or thinking
          through user journeys — I care about craft at every level. I&apos;m
          always looking for the next challenge that pushes me to grow.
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
