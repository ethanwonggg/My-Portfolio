import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/ethanwonggg",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ethan-wong-981135331/",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:ethan888.wong@gmail.com",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer id="contact" className="max-w-2xl mx-auto px-6 py-20 border-t border-border/50">
      <div className="mb-12">
        <h2 className="font-[family-name:var(--font-heading)] text-foreground text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          Let&apos;s work together
        </h2>
        <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
          Always keen to chat about new opportunities, interesting projects,
          or just tech in general.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
        <a
          href="mailto:ethan888.wong@gmail.com"
          className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full text-sm font-medium hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
        >
          Say hello
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <div className="flex items-center gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm"
            >
              <social.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{social.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="text-muted-foreground/40 text-xs">
        &copy; {new Date().getFullYear()} Ethan Wong. Built with Next.js &
        Tailwind.
      </div>
    </footer>
  );
}
