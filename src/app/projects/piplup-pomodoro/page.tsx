"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Timer,
  Bell,
  Volume2,
  Moon,
  Play,
  BarChart3,
  Monitor,
  Palette,
  Settings,
} from "lucide-react"
import { ImageModal } from "@/components/ui/image-modal"

const features = [
  {
    icon: Timer,
    title: "Pomodoro / Short / Long Break",
    description: "Switch between focus modes via tabs with customisable durations.",
  },
  {
    icon: Settings,
    title: "Customisable Durations",
    description: "Set your own timer lengths, defaults to 25 / 5 / 15 minutes.",
  },
  {
    icon: Bell,
    title: "Desktop Notifications",
    description: "Get alerted when a session ends so you never miss a break.",
  },
  {
    icon: Volume2,
    title: "Sound Effects",
    description: "Optional audio cues for session transitions.",
  },
  {
    icon: Moon,
    title: "Dark Mode",
    description: "Toggle dark mode from the settings panel.",
  },
  {
    icon: Play,
    title: "Auto-start",
    description: "Option to automatically begin the next session.",
  },
  {
    icon: BarChart3,
    title: "Progress Bar",
    description: "Visual countdown bar for the current session.",
  },
  {
    icon: Monitor,
    title: "Cross-platform",
    description: "Runs as a standalone desktop app on macOS and Windows.",
  },
]

const techStack = [
  { name: "Electron", detail: "Cross-platform desktop shell" },
  { name: "Vanilla JS", detail: "Plain HTML, CSS, and JavaScript" },
  { name: "Aseprite", detail: "Pixel art sprites and animations" },
  { name: "electron-builder", detail: "Packaging for distribution" },
]

const screenshots = [
  {
    src: "/projects/piplup-pomodoro/pip-working.png",
    alt: "Piplup Pomodoro - Focus mode",
    label: "Focus mode",
    description: "Piplup cheers you on during a Pomodoro session.",
  },
  {
    src: "/projects/piplup-pomodoro/pip-sleep.png",
    alt: "Piplup Pomodoro - Long break",
    label: "Long break",
    description: "Piplup takes a nap during a long break.",
  },
  {
    src: "/projects/piplup-pomodoro/pip-settings.png",
    alt: "Piplup Pomodoro - Settings panel",
    label: "Settings",
    description: "Customise timer durations, sounds, and dark mode.",
  },
]

export default function PiplupPomodoro() {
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
              <span className="text-muted-foreground text-xs font-mono">Desktop App</span>
            </div>
          </div>

          <h1
            className={`font-[family-name:var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] transition-all duration-700 delay-100 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Piplup Pomodoro
          </h1>

          <p
            className={`text-muted-foreground text-lg max-w-xl leading-relaxed transition-all duration-700 delay-200 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            A Piplup-themed Pomodoro timer desktop app with hand-crafted pixel
            art sprites and animations.
          </p>

          <div
            className={`flex flex-wrap items-center gap-2 pt-2 transition-all duration-700 delay-300 ease-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            {["Electron", "JavaScript", "Aseprite", "CSS"].map((tag) => (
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
            <span className="ml-3 text-xs text-muted-foreground/50 font-mono">demo.mp4</span>
          </div>
          <video
            className="w-full aspect-video object-contain bg-black/50"
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/projects/piplup-pomodoro/pip-working.png"
          >
            <source src="/projects/piplup-pomodoro/demo.mp4" type="video/mp4" />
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
            My girlfriend needed to lock in and study, so I built her a
            Piplup-themed Pomodoro Timer, complete with custom pixel art
            sprites and animations made in Aseprite.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            The Piplup character changes based on what activity is happening:
            cheering you on during focus sessions, stretching during short
            breaks, and sleeping during long breaks. Each sprite was drawn and
            animated frame-by-frame. This was super fun to make.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Built with Electron and vanilla JavaScript, the app runs natively
            on both macOS and Windows as a lightweight desktop app. No
            frameworks, no bloat. Just a clean, focused timer with a cute
            companion.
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

      {/* Sprite Showcase */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
          Custom Pixel Art
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          Every sprite was hand-drawn and animated frame-by-frame in Aseprite.
          Piplup reacts to what you&apos;re doing: working, resting, or celebrating.
        </p>
        <div className="rounded-xl border border-border/50 bg-secondary/30 p-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              { src: "/projects/piplup-pomodoro/sprite-working.png", label: "Working" },
              { src: "/projects/piplup-pomodoro/sprite-happy.png", label: "Happy" },
              { src: "/projects/piplup-pomodoro/sprite-sleeping.png", label: "Sleeping" },
              { src: "/projects/piplup-pomodoro/sprite-chudd.png", label: "Food Coma" },
            ].map((sprite) => (
              <ImageModal key={sprite.label} src={sprite.src} alt={`Piplup - ${sprite.label}`} label={sprite.label} description={`Hand-drawn pixel art sprite - ${sprite.label} state`} size="small">
                <div className="text-center group">
                  <div className="w-24 h-24 mx-auto mb-3 rounded-xl overflow-hidden bg-[#d4eef7]/10 border border-border/30 flex items-center justify-center p-3 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#d4eef7]/20">
                    <img
                      src={sprite.src}
                      alt={`Piplup - ${sprite.label}`}
                      className="w-full h-full object-contain [image-rendering:pixelated]"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">{sprite.label}</span>
                </div>
              </ImageModal>
            ))}
          </div>
          <div className="flex items-center justify-center mt-8 pt-6 border-t border-border/30">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                All sprites hand-drawn and animated in Aseprite
              </span>
            </div>
          </div>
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
            <p><span className="text-foreground">main.js</span> - Electron main process, window setup, IPC</p>
            <p><span className="text-foreground">renderer.js</span> - Timer logic, UI updates, settings</p>
            <p><span className="text-foreground">index.html</span> - App layout and structure</p>
            <p><span className="text-foreground">styles.css</span> - Layout and theming</p>
            <p><span className="text-foreground">assets/</span> - Icons and Piplup GIFs</p>
          </div>
        </div>
      </section>

      {/* Keyboard Shortcuts */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-6">
          Keyboard Shortcuts
        </h2>
        <div className="space-y-0">
          {[
            { key: "Space", action: "Play / Pause" },
            { key: "Ctrl+R", action: "Reset timer" },
            { key: "M", action: "Mute / Unmute sound" },
          ].map((shortcut, index) => (
            <div
              key={shortcut.key}
              className={`flex items-center justify-between py-3 ${index < 2 ? "border-b border-border/50" : ""}`}
            >
              <kbd className="px-2.5 py-1 rounded-md bg-secondary border border-border/50 text-foreground text-xs font-mono">
                {shortcut.key}
              </kbd>
              <span className="text-muted-foreground text-sm">{shortcut.action}</span>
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
