import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "PokeDrop — Ethan Wong",
  description:
    "A Chrome extension to monitor Australian retailers for Pokemon card restocks and get instant desktop notifications.",
}

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
