import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Piplup Pomodoro - Ethan Wong",
  description:
    "A Piplup-themed Pomodoro timer desktop app built with Electron, featuring hand-crafted pixel art sprites and animations.",
}

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
