"use client"

import { useState, useEffect, useCallback } from "react"
import { X } from "lucide-react"

interface ImageModalProps {
  src: string
  alt: string
  label?: string
  description?: string
  size?: "default" | "small"
  children: React.ReactNode
}

export function ImageModal({ src, alt, label, description, size = "default", children }: ImageModalProps) {
  const [open, setOpen] = useState(false)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open, close])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="cursor-zoom-in text-left w-full"
        aria-label={`Enlarge ${label || alt}`}
      >
        {children}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          <button
            onClick={close}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className={`relative w-full max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200 ${size === "small" ? "max-w-xs" : "max-w-5xl"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative overflow-hidden rounded-xl flex-1 min-h-0">
              <img
                src={src}
                alt={alt}
                className={`w-full h-full object-contain ${size === "small" ? "max-h-[40vh] [image-rendering:pixelated]" : "max-h-[75vh]"}`}
              />
            </div>

            {(label || description) && (
              <div className="mt-4 text-center px-4">
                {label && (
                  <h3 className="font-[family-name:var(--font-heading)] text-white text-sm font-medium">
                    {label}
                  </h3>
                )}
                {description && (
                  <p className="text-white/60 text-xs mt-1 leading-relaxed max-w-lg mx-auto">
                    {description}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
