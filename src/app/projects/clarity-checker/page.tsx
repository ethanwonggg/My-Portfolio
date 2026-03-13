"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Heading1,
  MousePointerClick,
  ShieldCheck,
  Eye,
  AlignLeft,
  KeyRound,
  BookOpen,
  Sun,
} from "lucide-react"
import { ImageModal } from "@/components/ui/image-modal"

const metrics = [
  {
    icon: Heading1,
    title: "Headline Clarity",
    score: "0 - 10",
    description:
      "Looks at the H1 tag. A concise headline under 10 words that communicates the core benefit scores highest. No H1 at all is an automatic zero.",
  },
  {
    icon: MousePointerClick,
    title: "Call-to-action Strength",
    score: "0 - 10",
    description:
      "Scans every button and link for action-oriented language across ~40 common phrases. Multiple clear CTAs score a 10, no recognisable CTA language drops it to a 2.",
  },
  {
    icon: ShieldCheck,
    title: "Trust Signals",
    score: "0 - 10",
    description:
      "Searches the full page text for social proof: testimonials, customer counts, partner logos, certifications (SOC 2, GDPR), press mentions, and case studies.",
  },
]

const designDecisions = [
  {
    icon: Sun,
    title: "Light Theme with Warm Neutrals",
    description:
      "Most dev tools default to dark mode. A light stone palette feels more approachable since the target user is a founder or marketer, not necessarily a developer.",
  },
  {
    icon: AlignLeft,
    title: "Left-aligned Layout",
    description:
      "Centred hero sections feel generic. Left alignment creates a natural reading flow and feels more like a tool than a marketing page.",
  },
  {
    icon: KeyRound,
    title: "No Accounts, No API Keys",
    description:
      "The whole thing runs locally. No data leaves the machine. This removes friction and makes it easy to demo.",
  },
  {
    icon: BookOpen,
    title: "Explanations Under Each Metric",
    description:
      "Scores without context are not useful. Each section explains what is being measured and why it matters, so the user learns something even if their page scores well.",
  },
  {
    icon: Eye,
    title: "Broad Keyword Matching",
    description:
      "Early versions only matched a handful of CTA phrases and missed things like \"Get in Touch\" or \"Book a Call\". Both keyword lists now cover real-world variation across industries.",
  },
]

const techStack = [
  { name: "Next.js (App Router)", detail: "Server and client rendering" },
  { name: "TypeScript", detail: "Type-safe codebase" },
  { name: "Tailwind CSS", detail: "Utility-first styling" },
  { name: "Cheerio", detail: "HTML parsing and analysis" },
]

export default function ClarityChecker() {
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
              <span className="text-muted-foreground text-xs font-mono">Web App</span>
            </div>
          </div>

          <h1
            className={`font-[family-name:var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] transition-all duration-700 delay-100 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Clarity Checker
          </h1>

          <p
            className={`text-muted-foreground text-lg max-w-xl leading-relaxed transition-all duration-700 delay-200 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            A lightweight tool that analyses startup landing pages and scores
            them on clarity. Paste a URL, get a breakdown of what&apos;s working
            and what needs fixing.
          </p>

          <div
            className={`flex flex-wrap items-center gap-2 pt-2 transition-all duration-700 delay-300 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {["Next.js", "TypeScript", "Tailwind CSS", "Cheerio"].map((tag) => (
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
            <span className="ml-3 text-xs text-muted-foreground/50 font-mono">clarity-checker demo</span>
          </div>
          <video
            className="w-full aspect-video object-contain bg-black/50"
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/projects/clarity-checker/hero.png"
          >
            <source src="/projects/clarity-checker/demo.mp4" type="video/mp4" />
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
            I kept seeing early-stage startups launch pages that buried their
            value proposition, had no clear CTA, or lacked any form of social
            proof. Those are fixable problems, but founders often don&apos;t
            notice them because they&apos;re too close to their own product.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            This tool gives them a quick, opinionated second opinion. It fetches
            the raw HTML of any landing page and runs it through three heuristic
            checks: headline clarity, call-to-action strength, and trust signals.
            The final score is the average of all three, out of 10.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            No accounts, no API keys, no data leaving the machine. Paste a URL,
            click Analyse, and get an instant breakdown.
          </p>
        </div>
      </section>

      {/* Screenshots */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          In Action
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ImageModal src="/projects/clarity-checker/results-good.png" alt="Clarity Checker - vercel.com scoring 9.3 out of 10" label="Strong page (9.3/10)" description="vercel.com nails the fundamentals. Tight headline, clear CTAs, and social proof throughout.">
            <div className="group">
              <div className="relative rounded-xl overflow-hidden border border-border/50 bg-secondary/30 mb-3 transition-all duration-300 group-hover:border-border group-hover:shadow-lg group-hover:shadow-black/20">
                <img
                  src="/projects/clarity-checker/results-good.png"
                  alt="Clarity Checker - vercel.com scoring 9.3 out of 10"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium">
                Strong page (9.3/10)
              </h3>
              <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">
                vercel.com nails the fundamentals. Tight headline, clear CTAs, and social proof throughout.
              </p>
            </div>
          </ImageModal>
          <ImageModal src="/projects/clarity-checker/results-improve.png" alt="Clarity Checker - stripe.com scoring 7.3 out of 10 with actionable feedback" label="Room to improve (7.3/10)" description="stripe.com loses points on headline length. The tool flags the issue and suggests a fix.">
            <div className="group">
              <div className="relative rounded-xl overflow-hidden border border-border/50 bg-secondary/30 mb-3 transition-all duration-300 group-hover:border-border group-hover:shadow-lg group-hover:shadow-black/20">
                <img
                  src="/projects/clarity-checker/results-improve.png"
                  alt="Clarity Checker - stripe.com scoring 7.3 out of 10 with actionable feedback"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium">
                Room to improve (7.3/10)
              </h3>
              <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">
                stripe.com loses points on headline length. The tool flags the issue and suggests a fix.
              </p>
            </div>
          </ImageModal>
        </div>
      </section>

      {/* How It Works - Metrics */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          How It Works
        </h2>
        <div className="space-y-4">
          {metrics.map((metric) => (
            <div
              key={metric.title}
              className="group p-6 rounded-xl border border-border/50 bg-card/50 hover:bg-secondary/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <metric.icon className="w-5 h-5 text-muted-foreground mt-0.5 shrink-0 group-hover:text-foreground transition-colors" />
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium">
                      {metric.title}
                    </h3>
                    <span className="text-muted-foreground/50 text-xs font-mono">
                      {metric.score}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {metric.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 rounded-xl border border-border/30 bg-secondary/20">
          <p className="text-muted-foreground text-sm text-center">
            The final score is the <span className="text-foreground font-medium">average of all three metrics</span>, out of 10.
          </p>
        </div>
      </section>

      {/* Design Decisions */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          Design Decisions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {designDecisions.map((decision) => (
            <div
              key={decision.title}
              className="group p-5 rounded-xl border border-border/50 bg-card/50 hover:bg-secondary/50 transition-all duration-300"
            >
              <decision.icon className="w-5 h-5 text-muted-foreground mb-3 group-hover:text-foreground transition-colors" />
              <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium mb-1">
                {decision.title}
              </h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {decision.description}
              </p>
            </div>
          ))}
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

      {/* Running It */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
          Running It
        </h2>
        <div className="rounded-xl border border-border/50 bg-secondary/30 p-6 font-mono text-sm">
          <div className="space-y-1 text-muted-foreground">
            <p><span className="text-foreground">npm install</span></p>
            <p><span className="text-foreground">npm run dev</span></p>
            <p className="pt-2 text-muted-foreground/70">
              Open localhost:3000. Paste a URL. Click Analyse.
            </p>
          </div>
        </div>
      </section>

      {/* No External Dependencies */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
          Privacy
        </h2>
        <div className="rounded-xl border border-border/50 bg-secondary/30 p-6">
          <div className="space-y-3 text-sm">
            {[
              "No external APIs or third-party services",
              "No database or user accounts",
              "No authentication required",
              "Everything runs locally on your machine",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="text-green-400 mt-0.5 text-xs">&#10003;</span>
                <span className="text-muted-foreground">{item}</span>
              </div>
            ))}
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
