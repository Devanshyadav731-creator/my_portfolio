# Devansh Yadav — AI/ML Engineer Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Fonts:** Plus Jakarta Sans & JetBrains Mono (`next/font/google`)

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Theme tokens, grid pattern, smooth scroll, reduced motion
│   ├── layout.tsx           # Root layout, metadata, and Google Fonts
│   └── page.tsx             # Composes all 9 portfolio sections
├── components/
│   ├── ui/
│   │   ├── Badge.tsx        # Reusable accent & neutral pill badges
│   │   ├── Card.tsx         # Glassmorphic card with electric blue / violet hover glow
│   │   ├── InteractiveEffects.tsx # Lightweight cursor spotlight
│   │   ├── Magnetic.tsx     # Subtle pointer attraction for primary actions
│   │   ├── Reveal.tsx       # IntersectionObserver scroll-reveal animation wrapper
│   │   ├── TiltCard.tsx     # Pointer-driven project card tilt
│   │   ├── TypingText.tsx   # Accessible hero typing animation
│   │   └── SectionHeading.tsx
│   ├── AboutSection.tsx
│   ├── CertificatesSection.tsx
│   ├── ContactSection.tsx
│   ├── EducationSection.tsx
│   ├── Footer.tsx
│   ├── HackathonsSection.tsx
│   ├── HeroSection.tsx
│   ├── Navbar.tsx
│   ├── ProjectsSection.tsx
│   └── SkillsSection.tsx
└── data/
    └── portfolio.ts         # Single source of truth for all portfolio content
```

## Updating Content

All personal information, social placeholders, skills, projects, education details, and hackathon/achievement slots live in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **GitHub, LinkedIn, Email:** Update `portfolioData.socials` and `portfolioData.contact.email`.
- **Projects:** Update repository/demo URLs in `portfolioData.projects` and set `isLinkPlaceholder: false`.
- **Certificates:** Update `portfolioData.certificates` and add certificate preview files under `public/certificates/`.
- **Hackathons & Achievements:** Replace the template entries in `portfolioData.hackathonsAndAchievements` and set `isPlaceholder: false`.

## Theme Switching

The portfolio defaults to dark mode. Use the Sun/Moon control in the navigation bar to switch themes; your selection is saved in browser local storage and restored on your next visit.

## Interactive Motion

The portfolio uses CSS transforms, `requestAnimationFrame`, and IntersectionObserver for its cursor spotlight, hero typing, one-time scroll reveals, project card tilt, and magnetic call-to-action buttons. Cursor-driven effects are disabled on touch devices and when reduced motion is enabled; no animation libraries are required.

## Local Setup

### Prerequisites

- **Node.js 18.18+ or 20 LTS** (includes `npm`) — download from [nodejs.org](https://nodejs.org/).

### Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build Check

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

### Option 1: Deploy via GitHub + Vercel Dashboard (Recommended)

1. Initialize a Git repository and push your project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio setup"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New... -> Project** and import your repository.
4. Vercel automatically detects **Next.js** (build command: `next build`, output directory: `.next`).
5. Click **Deploy**. Every future push to `main` will automatically trigger a new deployment.

### Option 2: Deploy via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

For production deployment:

```bash
vercel --prod
```
