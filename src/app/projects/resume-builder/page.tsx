"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  FileText,
  Sparkles,
  Download,
  Type,
  Columns2,
  ScanSearch,
  Palette,
  BrainCircuit,
  Layers,
  Eye,
} from "lucide-react"
import { ImageModal } from "@/components/ui/image-modal"

const features = [
  {
    icon: FileText,
    title: "Live Preview",
    description: "See your resume update in real-time as you type, with a pixel-perfect single-page layout.",
  },
  {
    icon: BrainCircuit,
    title: "AI Import",
    description: "Paste structured JSON and have the app populate every section automatically.",
  },
  {
    icon: ScanSearch,
    title: "ATS-Friendly",
    description: "Single-column, table-free layout with ATS-safe fonts and headings that parsers can read.",
  },
  {
    icon: Download,
    title: "PDF Export",
    description: "One-click export to a clean PDF that looks great on screen and on paper.",
  },
  {
    icon: Palette,
    title: "Design Templates",
    description: "Choose between Big Tech Classic, Startup Clean, and Academic Structured templates.",
  },
  {
    icon: Type,
    title: "Typography Control",
    description: "Pick from ATS-safe fonts (Inter, Calibri, Arial, etc.) and fine-tune font size and line spacing.",
  },
  {
    icon: Columns2,
    title: "Section Editor",
    description: "Dedicated panels for Contact, Experience, Projects, Education, Skills, and more.",
  },
  {
    icon: Eye,
    title: "View as Recruiter",
    description: "Preview mode that shows your resume exactly as a recruiter would see it.",
  },
]

const techStack = [
  { name: "React", detail: "Component-driven UI" },
  { name: "TypeScript", detail: "Type-safe application logic" },
  { name: "Vite", detail: "Fast dev server and bundler" },
  { name: "Zustand", detail: "Lightweight state management" },
  { name: "Node.js", detail: "Runtime environment" },
]

const screenshots = [
  {
    src: "/projects/resume-builder/contact-panel.png",
    alt: "Resume Builder - Contact editing panel",
    label: "Contact Editor",
    description: "Fill in your details with live preview updating on the right.",
  },
  {
    src: "/projects/resume-builder/design-panel.png",
    alt: "Resume Builder - Design settings panel",
    label: "Design Settings",
    description: "Choose templates and fonts, and fine-tune typography.",
  },
]

const demos = [
  {
    src: "/projects/resume-builder/demo-editor.mp4",
    label: "Editor walkthrough",
    description: "Filling out sections and seeing the live preview update in real-time.",
  },
  {
    src: "/projects/resume-builder/demo-ai-import.mp4",
    label: "Resume analysis",
    description: "Automatic scoring, ATS simulation, quantification checks, and AI detectability.",
  },
]

export default function ResumeBuilder() {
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
            Resume Builder
          </h1>

          <p
            className={`text-muted-foreground text-lg max-w-xl leading-relaxed transition-all duration-700 delay-200 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            A single-page, ATS-friendly resume builder with tight typography,
            recruiter-oriented analysis tools, and an AI import workflow.
          </p>

          <div
            className={`flex flex-wrap items-center gap-2 pt-2 transition-all duration-700 delay-300 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {["React", "TypeScript", "Vite", "Zustand", "Node.js"].map((tag) => (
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

      {/* Primary Demo Video */}
      <section
        className={`max-w-3xl mx-auto px-6 pb-16 transition-all duration-700 delay-400 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="relative rounded-xl overflow-hidden border border-border/50 bg-secondary/30">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/50">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <span className="ml-3 text-xs text-muted-foreground/50 font-mono">editor walkthrough</span>
          </div>
          <video
            className="w-full aspect-video object-contain bg-black/50"
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/projects/resume-builder/contact-panel.png"
          >
            <source src="/projects/resume-builder/demo-editor.mp4" type="video/mp4" />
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
            As a computer science student I applied to a lot of roles with a
            pretty average resume. Most resume builders I tried felt clunky,
            paywalled, or over-designed, so I decided to build my own and
            tune it for what actually worked in my own applications.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            This is that tool: a single-page, ATS-friendly resume builder
            with tight typography and clean defaults. The preview updates
            live, the layout stays on one page, and the output is what I
            personally send out to recruiters. No generic template look.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I also added an AI import workflow so you can go from raw
            background text to a polished resume quickly, and a &ldquo;View as
            Recruiter&rdquo; mode so you can see exactly what they see.
          </p>
        </div>
      </section>

      {/* Screenshots */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          Screenshots
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

      {/* Resume Analysis Demo */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
          Automatic Analysis
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          Hit analyse and get an instant breakdown of your resume: metrics
          scoring, quantification checks, ATS simulation, AI detectability,
          and diversity analysis, all in one panel.
        </p>
        <div className="relative rounded-xl overflow-hidden border border-border/50 bg-secondary/30">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/50">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <span className="ml-3 text-xs text-muted-foreground/50 font-mono">resume analysis</span>
          </div>
          <video
            className="w-full aspect-video object-contain bg-black/50"
            controls
            muted
            loop
            playsInline
            preload="metadata"
            poster="/projects/resume-builder/design-panel.png"
          >
            <source src="/projects/resume-builder/demo-ai-import.mp4" type="video/mp4" />
          </video>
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

      {/* How It Works */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-8">
          How It Works
        </h2>
        <div className="space-y-6">
          {[
            {
              step: "01",
              icon: Layers,
              title: "Fill out your resume",
              body: "Use the section panels on the left to edit contact details, experience, projects, education, and skills. The preview on the right updates live and stays single-column, table-free, and ATS-safe.",
            },
            {
              step: "02",
              icon: Sparkles,
              title: "AI Import (optional)",
              body: "Paste structured JSON into the AI Import tab. The importer parses it, maps it into the internal Zustand store, and fills every section, generating IDs and bullets automatically.",
            },
            {
              step: "03",
              icon: Download,
              title: "Export for recruiters",
              body: "Hit Export to generate a single-page PDF with clean, dark text on a white background. No graphics or tables, just what ATS systems and recruiters want to see.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex gap-5 p-5 rounded-xl border border-border/50 bg-card/50"
            >
              <div className="flex-shrink-0 flex flex-col items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground/50">{item.step}</span>
                <item.icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-foreground text-sm font-medium mb-1">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {item.body}
                </p>
              </div>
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
