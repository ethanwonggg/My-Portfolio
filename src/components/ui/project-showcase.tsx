"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { ArrowUpRight } from "lucide-react"

export interface Project {
  title: string
  description: string
  year: string
  link: string
  image: string
  tags: string[]
}

const defaultProjects: Project[] = [
  {
    title: "Piplup Pomodoro",
    description: "Built my girlfriend a Pomodoro timer with custom pixel art sprites I drew in Aseprite.",
    year: "2026",
    link: "/projects/piplup-pomodoro",
    image: "/projects/piplup-pomodoro/pip-working.png",
    tags: ["Electron", "JavaScript", "Aseprite"],
  },
  {
    title: "Resume Builder",
    description: "Needed a resume that actually got callbacks, so I built my own builder from scratch.",
    year: "2026",
    link: "/projects/resume-builder",
    image: "/projects/resume-builder/contact-panel.png",
    tags: ["React", "TypeScript", "Zustand"],
  },
  {
    title: "PokeDrop",
    description: "Got tired of scalpers beating me to Pokemon card drops, so I built a Chrome extension to fight back.",
    year: "2026",
    link: "/projects/pokedrop",
    image: "/projects/pokedrop/retailers.png",
    tags: ["Chrome MV3", "JavaScript"],
  },
  {
    title: "Clarity Checker",
    description: "Kept seeing startups launch pages that buried their value prop, so I built a tool that scores them.",
    year: "2026",
    link: "/projects/clarity-checker",
    image: "/projects/clarity-checker/hero.png",
    tags: ["Next.js", "TypeScript", "Cheerio"],
  },
]

interface ProjectShowcaseProps {
  projects?: Project[]
}

export function ProjectShowcase({ projects = defaultProjects }: ProjectShowcaseProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor
    }

    const animate = () => {
      setSmoothPosition((prev) => ({
        x: lerp(prev.x, mousePosition.x, 0.12),
        y: lerp(prev.y, mousePosition.y, 0.12),
      }))
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [mousePosition])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }

  const handleMouseEnter = (index: number) => {
    setHoveredIndex(index)
    setIsVisible(true)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
    setIsVisible(false)
  }

  return (
    <section id="work" ref={containerRef} onMouseMove={handleMouseMove} className="relative w-full max-w-2xl mx-auto px-6 py-16">
      <h2 className="text-muted-foreground text-sm font-medium tracking-wide uppercase mb-12">Selected Work</h2>

      {/* Floating preview image */}
      <div
        className="pointer-events-none fixed z-50 overflow-hidden rounded-2xl shadow-2xl shadow-black/30"
        style={{
          left: containerRef.current?.getBoundingClientRect().left ?? 0,
          top: containerRef.current?.getBoundingClientRect().top ?? 0,
          transform: `translate3d(${smoothPosition.x + 24}px, ${smoothPosition.y - 120}px, 0)`,
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.8,
          transition: "opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), scale 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div className="relative w-[300px] h-[200px] bg-secondary rounded-2xl overflow-hidden">
          {projects.map((project, index) => (
            <img
              key={project.title}
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out"
              style={{
                opacity: hoveredIndex === index ? 1 : 0,
                scale: hoveredIndex === index ? 1 : 1.1,
                filter: hoveredIndex === index ? "none" : "blur(10px)",
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      </div>

      <div className="space-y-0">
        {projects.map((project, index) => (
          <a
            key={project.title}
            href={project.link}
            className="group block"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="relative py-6 border-t border-border/60 transition-all duration-300 ease-out">
              <div
                className={`
                  absolute inset-0 -mx-4 px-4 bg-secondary/40 rounded-xl
                  transition-all duration-300 ease-out
                  ${hoveredIndex === index ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"}
                `}
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <span
                    className={`
                      text-[11px] font-mono text-muted-foreground/40 tabular-nums pt-1.5 w-5
                      transition-colors duration-300
                      ${hoveredIndex === index ? "text-foreground/50" : ""}
                    `}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="inline-flex items-center gap-2">
                      <h3 className="font-[family-name:var(--font-heading)] text-foreground font-medium text-lg tracking-tight">
                        <span className="relative">
                          {project.title}
                          <span
                            className={`
                              absolute left-0 -bottom-0.5 h-px bg-foreground
                              transition-all duration-300 ease-out
                              ${hoveredIndex === index ? "w-full" : "w-0"}
                            `}
                          />
                        </span>
                      </h3>

                      <ArrowUpRight
                        className={`
                          w-4 h-4 text-muted-foreground
                          transition-all duration-300 ease-out
                          ${
                            hoveredIndex === index
                              ? "opacity-100 translate-x-0 translate-y-0"
                              : "opacity-0 -translate-x-2 translate-y-2"
                          }
                        `}
                      />
                    </div>

                    <p
                      className={`
                        text-muted-foreground text-sm mt-1.5 leading-relaxed
                        transition-all duration-300 ease-out
                        ${hoveredIndex === index ? "text-foreground/70" : "text-muted-foreground"}
                      `}
                    >
                      {project.description}
                    </p>

                    <div
                      className={`
                        flex flex-wrap gap-1.5 mt-3
                        transition-all duration-300 ease-out
                        ${hoveredIndex === index ? "opacity-100 translate-y-0" : "opacity-60 translate-y-0"}
                      `}
                    >
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-secondary/80 text-muted-foreground border border-border/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <span
                  className={`
                    text-xs font-mono text-muted-foreground/50 tabular-nums pt-1.5
                    transition-all duration-300 ease-out
                    ${hoveredIndex === index ? "text-foreground/50" : ""}
                  `}
                >
                  {project.year}
                </span>
              </div>
            </div>
          </a>
        ))}

        <div className="border-t border-border/60" />
      </div>
    </section>
  )
}
