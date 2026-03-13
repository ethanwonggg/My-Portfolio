import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Clarity Checker - Ethan Wong",
  description:
    "A lightweight tool that analyses startup landing pages and scores them on headline clarity, calls to action, and trust signals.",
}

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
