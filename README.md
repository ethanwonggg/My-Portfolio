# ethanwong.dev - Personal Portfolio

My personal portfolio site, built to showcase my projects and give recruiters a quick sense of who I am and what I build.

Live at: *coming soon*

## Projects

- **Piplup Pomodoro** - A Piplup-themed Pomodoro timer desktop app built with Electron, featuring hand-crafted pixel art sprites and animations made in Aseprite.
- **Resume Builder** - A single-page, ATS-friendly resume builder with live preview, recruiter analysis tools, and an AI import workflow. Built with React, TypeScript, and Zustand.
- **PokeDrop** - A Chrome extension that monitors Australian retailers for Pokemon card restocks and sends instant desktop notifications. Built with vanilla JS and Chrome Manifest V3 APIs.
- **Clarity Checker** - A lightweight tool that analyses startup landing pages and scores them on headline clarity, calls to action, and trust signals. Built with Next.js, TypeScript, and Cheerio.

Each project has its own detail page with video demos, screenshots, features, and tech breakdowns.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Fonts:** Inter, Space Grotesk, JetBrains Mono (via `next/font`)
- **Icons:** Lucide React
- **Deployment:** Vercel

## Running Locally

```bash
git clone https://github.com/ethanwonggg/My-Portfolio.git
cd My-Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Theme variables and base styles
│   └── projects/
│       ├── piplup-pomodoro/    # Piplup Pomodoro detail page
│       ├── resume-builder/     # Resume Builder detail page
│       ├── pokedrop/           # PokeDrop detail page
│       └── clarity-checker/    # Clarity Checker detail page
├── components/
│   ├── hero.tsx                # Hero section
│   ├── navbar.tsx              # Fixed navigation bar
│   ├── about.tsx               # About section
│   ├── footer.tsx              # Footer with socials
│   └── ui/
│       └── project-showcase.tsx # Interactive project list with hover previews
└── lib/
    └── utils.ts                # Utility helpers (cn)
```

## Building for Production

```bash
npm run build
npm start
```

## Licence

MIT
