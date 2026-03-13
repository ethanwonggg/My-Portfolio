import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Resume Builder — Ethan Wong",
  description:
    "A single-page, ATS-friendly resume builder with tight typography, recruiter analysis tools, and an AI import workflow.",
}

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
