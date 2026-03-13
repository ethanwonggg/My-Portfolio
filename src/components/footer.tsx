import { Github, Linkedin, Mail } from "lucide-react";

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
    <footer id="contact" className="max-w-2xl mx-auto px-6 py-16 border-t border-border/50">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium mb-1">
            Let&apos;s connect
          </h2>
          <p className="text-muted-foreground text-xs">
            Open to opportunities, collaborations, and conversations.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-10 text-muted-foreground/50 text-xs">
        &copy; {new Date().getFullYear()} Ethan Wong. Built with Next.js &
        Tailwind.
      </div>
    </footer>
  );
}
