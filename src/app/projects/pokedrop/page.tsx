"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Bell,
  Search,
  Store,
  Timer,
  ExternalLink,
  History,
  DollarSign,
  Volume2,
  Shield,
  Zap,
  Filter,
} from "lucide-react"
import { ImageModal } from "@/components/ui/image-modal"

const features = [
  {
    icon: Zap,
    title: "Real-time Monitoring",
    description: "Automatically checks Australian retailers for new Pokemon card drops at your chosen interval.",
  },
  {
    icon: Bell,
    title: "Instant Notifications",
    description: "Desktop notifications the moment new products are detected. Never miss a restock.",
  },
  {
    icon: Store,
    title: "8+ Retailers",
    description: "EB Games, Big W, JB Hi-Fi, Target, Kmart, Zing, Gameology, Good Games, and Pokemon Center.",
  },
  {
    icon: Search,
    title: "Keyword Filters",
    description: "Only get notified for specific sets like Prismatic Evolutions, ETB, Booster Box, UPC, and more.",
  },
  {
    icon: DollarSign,
    title: "Price Range Filter",
    description: "Set min/max price thresholds and a \"good value\" filter to avoid scalper markups.",
  },
  {
    icon: Timer,
    title: "Customisable Intervals",
    description: "Check every 30 seconds to 5 minutes. You control how aggressive the monitoring is.",
  },
  {
    icon: ExternalLink,
    title: "Auto-open Links",
    description: "Optionally auto-open product pages in new tabs when drops are detected.",
  },
  {
    icon: History,
    title: "Drop History",
    description: "Track every drop you\u2019ve found with a full history log.",
  },
]

const retailers = [
  { name: "EB Games", url: "ebgames.com.au" },
  { name: "Big W", url: "bigw.com.au" },
  { name: "JB Hi-Fi", url: "jbhifi.com.au" },
  { name: "Target", url: "target.com.au" },
  { name: "Kmart", url: "kmart.com.au" },
  { name: "Zing Pop Culture", url: "zingpopculture.com.au" },
  { name: "Gameology", url: "gameology.com.au" },
  { name: "Good Games", url: "goodgames.com.au" },
  { name: "Pokemon Center", url: "pokemoncenter.com" },
]

const techStack = [
  { name: "Chrome Extension MV3", detail: "Manifest V3 architecture" },
  { name: "Vanilla JavaScript", detail: "No frameworks, plain JS" },
  { name: "Chrome Storage API", detail: "Local data persistence" },
  { name: "Chrome Alarms API", detail: "Scheduled background checks" },
  { name: "Chrome Notifications API", detail: "Desktop alert system" },
]

const screenshots = [
  {
    src: "/projects/pokedrop/retailers.png",
    alt: "PokeDrop - Retailers panel",
    label: "Retailers",
    description: "Toggle which Australian retailers to monitor for restocks.",
  },
  {
    src: "/projects/pokedrop/keywords.png",
    alt: "PokeDrop - Keywords panel",
    label: "Keywords",
    description: "Filter by set name with quick-add buttons for popular products.",
  },
  {
    src: "/projects/pokedrop/settings.png",
    alt: "PokeDrop - Settings panel",
    label: "Settings",
    description: "Scan interval, good value filter, notifications, and price range.",
  },
]

export default function PokeDrop() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to projects
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative max-w-3xl mx-auto px-6 pt-28 pb-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="relative space-y-6">
          <div
            className={`transition-all duration-700 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-muted-foreground text-xs font-mono tabular-nums">2026</span>
              <span className="w-px h-3 bg-border" />
              <span className="text-muted-foreground text-xs font-mono">Chrome Extension</span>
            </div>
          </div>

          <h1
            className={`font-[family-name:var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] transition-all duration-700 delay-100 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Pok&eacute;Drop
          </h1>

          <p
            className={`text-muted-foreground text-lg max-w-xl leading-relaxed transition-all duration-700 delay-200 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            A Chrome extension that monitors Australian retailers for Pokemon
            card restocks and sends instant desktop notifications.
          </p>

          <div
            className={`flex flex-wrap items-center gap-2 pt-2 transition-all duration-700 delay-300 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {["Chrome MV3", "JavaScript", "Chrome APIs"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-mono bg-secondary text-muted-foreground border border-border/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Video Demo */}
      <section
        className={`max-w-3xl mx-auto px-6 pb-16 transition-all duration-700 delay-400 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="relative rounded-xl overflow-hidden border border-border/50 bg-secondary/30">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/50">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <span className="ml-3 text-xs text-muted-foreground/50 font-mono">pokedrop demo</span>
          </div>
          <video
            className="w-full aspect-video object-contain bg-black/50"
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/projects/pokedrop/retailers.png"
          >
            <source src="/projects/pokedrop/demo.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
          The Story
        </h2>
        <div className="space-y-4">
          <p className="text-foreground/90 text-lg leading-relaxed">
            Born from my passion for collecting Pokemon cards and fury against
            scalpers, I decided to build a tool that gives regular collectors a
            fair shot at MSRP drops.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Scalpers use bots and scripts to snatch up stock the moment it
            appears. This extension levels the playing field. It monitors
            Australian retailers in the background and fires a desktop
            notification the second a new product is detected, so you can grab
            it before it&apos;s gone.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Built entirely with vanilla JavaScript and Chrome&apos;s Manifest V3
            APIs, the extension stores everything locally on your device. No
            accounts, no telemetry, no data collection. Just fast, private
            restock alerts.
          </p>
        </div>
      </section>

      {/* Screenshots */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          Screenshots
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {screenshots.map((shot) => (
            <ImageModal key={shot.label} src={shot.src} alt={shot.alt} label={shot.label} description={shot.description}>
              <div className="group">
                <div className="relative rounded-xl overflow-hidden border border-border/50 bg-secondary/30 mb-3 transition-all duration-300 group-hover:border-border group-hover:shadow-lg group-hover:shadow-black/20">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium">
                  {shot.label}
                </h3>
                <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">
                  {shot.description}
                </p>
              </div>
            </ImageModal>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-5 rounded-xl border border-border/50 bg-card/50 hover:bg-secondary/50 transition-all duration-300"
            >
              <feature.icon className="w-5 h-5 text-muted-foreground mb-3 group-hover:text-foreground transition-colors" />
              <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium mb-1">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Supported Retailers */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          Supported Retailers
        </h2>
        <div className="rounded-xl border border-border/50 bg-secondary/30 overflow-hidden">
          {retailers.map((retailer, index) => (
            <div
              key={retailer.name}
              className={`flex items-center justify-between px-5 py-3.5 ${index < retailers.length - 1 ? "border-b border-border/30" : ""}`}
            >
              <span className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium">
                {retailer.name}
              </span>
              <span className="text-muted-foreground text-xs font-mono">
                {retailer.url}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Tips */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          Quick Tips
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Filter,
              title: "Use keyword filters",
              body: "Add specific set names like \"Prismatic Evolutions\" or \"ETB\" to avoid noise from products you don\u2019t want.",
            },
            {
              icon: DollarSign,
              title: "Set a price range",
              body: "Enable the good value filter and set a max price to automatically skip scalper-priced listings.",
            },
            {
              icon: Volume2,
              title: "Enable sound alerts",
              body: "Turn on sound effects in settings so you hear the alert even if you\u2019re in another tab.",
            },
            {
              icon: Shield,
              title: "Respect the retailers",
              body: "Avoid setting extremely short check intervals. 1\u20132 minutes is plenty fast without being abusive.",
            },
          ].map((tip) => (
            <div
              key={tip.title}
              className="p-5 rounded-xl border border-border/50 bg-card/50"
            >
              <tip.icon className="w-5 h-5 text-muted-foreground mb-3" />
              <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium mb-1">
                {tip.title}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {tip.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
          Privacy
        </h2>
        <div className="rounded-xl border border-border/50 bg-secondary/30 p-6">
          <div className="space-y-3 text-sm">
            {[
              "Only accesses retailer websites you enable",
              "Stores all data locally on your device",
              "Does not collect or transmit personal information",
              "Does not require any account or login",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="text-green-400 mt-0.5 text-xs">&#10003;</span>
                <span className="text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          Tech Stack
        </h2>
        <div className="space-y-0">
          {techStack.map((tech, index) => (
            <div
              key={tech.name}
              className={`flex items-center justify-between py-4 ${index < techStack.length - 1 ? "border-b border-border/50" : ""}`}
            >
              <span className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium">
                {tech.name}
              </span>
              <span className="text-muted-foreground text-xs font-mono">
                {tech.detail}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Project Structure */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
          Project Structure
        </h2>
        <div className="rounded-xl border border-border/50 bg-secondary/30 p-6 font-mono text-sm">
          <div className="space-y-1 text-muted-foreground">
            <p><span className="text-foreground">manifest.json</span> - Extension manifest (MV3)</p>
            <p><span className="text-foreground">popup.html</span> - Extension popup UI</p>
            <p><span className="text-foreground">popup.css</span> - Popup styles</p>
            <p><span className="text-foreground">popup.js</span> - Popup logic</p>
            <p><span className="text-foreground">background.js</span> - Service worker for monitoring</p>
            <p><span className="text-foreground">icons/</span> - Extension icons (16-128px)</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto px-6 py-12 border-t border-border/50">
        <div className="flex items-center justify-between">
          <Link
            href="/#work"
            className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-200 inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to all projects
          </Link>
          <span className="text-muted-foreground/50 text-xs">&copy; {new Date().getFullYear()} Ethan Wong</span>
        </div>
      </footer>
    </main>
  )
}
