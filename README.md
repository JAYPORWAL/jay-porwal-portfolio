<div align="center">

# Jay Porwal — Engineering Portfolio & Creator Hub

**DevOps · Cloud Infrastructure · Generative AI**

[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Deploy Ready](https://img.shields.io/badge/Deploy-Vercel%20%7C%20Netlify-111317?style=flat-square&logo=vercel&logoColor=white)](#deployment-free-on-vercel--netlify)

Fast, minimalist, recruiter-focused portfolio built for quick scanning (~45-second read) — paired with a completely separate **Build With Jay** Creator Hub (`@its.jayporwal · 16.7K`) and a zero-dependency contact backend.

[LinkedIn](https://www.linkedin.com/in/jay-porwal-1b0a79259) &nbsp;·&nbsp; [GitHub](https://github.com/JAYPORWAL) &nbsp;·&nbsp; [Credly Badges](https://www.credly.com/users/jay-gupta.303cc597) &nbsp;·&nbsp; [Instagram](https://www.instagram.com/its.jayporwal/) &nbsp;·&nbsp; [Kreato Store](https://kreato.co.in/its-jayporwal)

</div>

---

## Highlights

- **Recruiter-First Engineering Portfolio (`jayporwal`)**
  - Clean single-page editorial layout (warm cream `#F6F4EE`, crisp white `#FFFFFF`, obsidian ink `#0B0D12`, solar yellow `#FACC15`) — zero fluff, zero animation delays.
  - **Hero:** Concise DevOps/Cloud/GenAI intro, availability status, one-click Resume PDF modal & download, direct LinkedIn/GitHub/Contact links.
  - **Experience:** All 4 roles stacked vertically with real company logos and repo references — `MHTECHIN`, `InvisiaX` (`Cloud & Deployment Lead`), `Maghraut Technologies Pvt. Ltd.`, and `Elevate Lab`.
  - **Selected Projects:** Live **GitHub REST API** integration highlighting 4 curated DevOps/Cloud repos (`terraform-docker-infra-setup`, `nodejs-ci-cd-demo-app`, `system-monitoring-netdata-docker`, `ci-cd-pipeline-docker`), compact InvisiaX deployment architecture diagram, and graceful rate-limit fallback.
  - **Core Stack & Verified Badges:** Grouped 4-row stack matrix (`Cloud Platforms`, `DevOps & Infra`, `Code & Data`, `AI Engineering`), **3 real AWS Educate Credly badges** with official artwork and direct verification links, plus Google Cloud & Elevate Lab certificates.
- **Separate Creator Hub (`buildwithjay` · `#creator`)**
  - Dedicated navigation bar (`Overview · Content Themes · Kreato Kits · Instagram ↗ · Kreato Store ↗ · ← Portfolio`), cleanly isolated from the hiring portfolio.
  - Showcases **6 filterable content themes** (`@its.jayporwal · 16.7K`) and **12 Kreato digital learning resources**.
- **Separated Contact Backend + Free Serverless Adapters**
  - Local zero-dependency Node.js REST API (`backend/server.mjs`) with validation, honeypot spam protection, rate limiting, and **Resend** email forwarding.
  - Production-ready free serverless functions for **both Netlify (`netlify/functions/contact.mjs`) and Vercel (`api/contact.js`)**.

---

## Project Structure

```text
portfolio/
├── public/
│   ├── Jay-Porwal-Resume.pdf      # Embedded & downloadable resume PDF
│   ├── _redirects                 # SPA fallback for Netlify
│   └── images/                    # Portraits, company logos & 49 local tech SVGs
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Dual-mode navbar (jayporwal / buildwithjay)
│   │   ├── Footer.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── sections/              # Hero, Experience, Projects, Skills, Contact, Creator, Kreato
│   │   └── ui/                    # CreatorSideTab, TechIcon, Icon3D, SocialIcons
│   ├── data/                      # Centralized profile, roles, repos, resources & skills config
│   ├── App.tsx                    # Single-page scroll-spy + isolated Creator Hub switch
│   └── index.css                  # Tailwind v4 design tokens & typography
├── backend/
│   ├── server.mjs                 # Standalone zero-dependency Node.js contact API
│   ├── package.json
│   ├── .env.example               # Copy to backend/.env locally (git-ignored)
│   └── README.md
├── api/
│   └── contact.js                 # Vercel Serverless Function (FREE Hobby tier)
├── netlify/
│   └── functions/contact.mjs      # Netlify Serverless Function (FREE tier)
├── netlify.toml                   # Netlify build, redirects & security headers
└── vite.config.ts                 # Vite 8 config + local /api -> :5000 proxy
```

---

## Local Development

Run the frontend and backend in two terminals:

```powershell
# Terminal 1 — Frontend (http://127.0.0.1:5173)
npm install
npm run dev

# Terminal 2 — Contact Backend API (http://127.0.0.1:5000)
cd backend
copy .env.example .env   # Add your free RESEND_API_KEY from resend.com
npm start
```

Vite automatically proxies `/api/*` requests to `http://127.0.0.1:5000`.

### Build & Typecheck

```powershell
npm run typecheck
npm run build
```

---

## Deployment (FREE on Vercel / Netlify)

Both platforms deploy the frontend and serverless `/api/contact` backend on their free tiers.

1. Push this repository to GitHub (`backend/.env` and `backend/data/messages.json` are excluded via `.gitignore`).
2. Import the repo on **[Vercel](https://vercel.com)** *(auto-detects Vite + `api/contact.js`)* or **[Netlify](https://netlify.com)** *(auto-reads `netlify.toml` + `netlify/functions/contact.mjs`)*.
3. Add these **Environment Variables** in your project dashboard:

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | Free API key from [resend.com](https://resend.com) (`3,000 emails/mo`) |
| `CONTACT_TO_EMAIL` | `jayporwal3101@gmail.com` |

4. *(Optional)* Attach a custom domain (e.g. `jayporwal.me` or `jayporwal.tech` via the GitHub Student Developer Pack) with automatic HTTPS.

---

## Customization

All profile links, education, media paths, and navigation items live in one place:

- **Profile & links:** `src/data/siteConfig.ts`
- **Experience & Credly badges:** `src/data/experience.ts`
- **Featured GitHub repos:** `src/data/github.ts`
- **Creator themes & Kreato kits:** `src/data/creator.ts`, `src/data/resources.ts`

---

## Author

**Jay Porwal** — B.Tech. Electrical Engineering, AKTU University (2022–2026)

- LinkedIn: [linkedin.com/in/jay-porwal-1b0a79259](https://www.linkedin.com/in/jay-porwal-1b0a79259)
- GitHub: [github.com/JAYPORWAL](https://github.com/JAYPORWAL)
- Credly: [credly.com/users/jay-gupta.303cc597](https://www.credly.com/users/jay-gupta.303cc597)
- Email: `jayporwal3101@gmail.com`
