# Pallavi K P — Personal Portfolio Website

Production-ready personal portfolio website for **Pallavi K P** (GenAI Engineer & AI/ML Systems Builder). Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, fully optimized for zero-configuration deployment on **Vercel**.

---

## 🚀 Key Features

- **Next.js 14 App Router**: Modern server and client components with nested routing and edge-ready API routes.
- **Dark Mode by Default**: High-contrast, dark neutral technical theme (`#0B0F17`) with cyan/violet accents and a light mode toggle powered by `next-themes`.
- **Typography (`next/font`)**:
  - `Space Grotesk` for sharp geometric headings
  - `Inter` for clean, highly readable body copy
  - `JetBrains Mono` for badges, technical metadata, and metrics
- **Framer Motion Animations**: Subtle entrance animations, scroll reveals, and fluid layout filtering for project cards.
- **Interactive Project Filtering**: Filter the 7 featured systems across `GenAI`, `ML`, `Full-Stack`, `Blockchain`, and `Team Project`.
- **Highlighted Metrics & Live Indicators**: Each card showcases key performance indicators (e.g., `<100ms Latency`, `96.7% Accuracy`, `38.2M+ Events`) with pulsating live demo indicators for deployed platforms (`FoodSafe`, `TransitOps`).
- **Downloadable Resume**: Professional PDF served directly from `/public/resume.pdf`.
- **Working Contact Pipeline**: Dedicated serverless API route (`/api/contact`) with validation and instant `mailto:` fallback.
- **SEO & Social Share**:
  - Dynamic Open Graph image generation via `src/app/opengraph-image.tsx`
  - Automated `robots.txt` (`src/app/robots.ts`)
  - Automated `sitemap.xml` (`src/app/sitemap.ts`)
  - Semantic HTML5, ARIA labels, and Lighthouse performance optimization.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14.2 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **Animation**: Framer Motion 11
- **Icons**: Lucide React
- **Theming**: Next-Themes

---

## 💻 Local Development Setup

### Prerequisites

Ensure you have **Node.js 18.17+** (or Node 20+) installed on your machine.

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/pallavi24kp/portfolio.git
cd portfolio
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Build for Production

```bash
npm run build
npm run start
```

---

## ☁️ Zero-Config Vercel Deployment

This project is structured specifically for zero-configuration deployment to Vercel.

### Method 1: Deploy with Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel automatically detects Next.js 14 and configures the build settings.

### Method 2: Deploy via GitHub & Vercel Dashboard

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial production portfolio release"
   git branch -M main
   git remote add origin https://github.com/pallavi24kp/portfolio.git
   git push -u origin main
   ```
2. Navigate to [vercel.com/new](https://vercel.com/new).
3. Import your `portfolio` repository.
4. Click **Deploy**. Vercel will build and deploy the site automatically.

---

## 📁 Project Structure

```
├── public/
│   ├── avatar.svg             # Monogram / abstract AI avatar
│   └── resume.pdf             # Downloadable resume document
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts   # Contact form submission endpoint
│   │   ├── globals.css        # Tailwind directives and theme styles
│   │   ├── layout.tsx         # Root layout with fonts & ThemeProvider
│   │   ├── opengraph-image.tsx# Dynamic OG image generator
│   │   ├── page.tsx           # Single-page assembly
│   │   ├── robots.ts          # SEO crawler rules
│   │   └── sitemap.ts         # SEO sitemap index
│   ├── components/
│   │   ├── providers/
│   │   │   └── ThemeProvider.tsx # Next-themes client wrapper
│   │   ├── ui/
│   │   │   ├── ProjectCard.tsx   # Interactive project card with metric pill
│   │   │   ├── SectionHeading.tsx# Standardized section header
│   │   │   └── ThemeToggle.tsx   # Dark/light theme switch
│   │   ├── About.tsx          # Education & background summary
│   │   ├── Achievements.tsx   # Research paper, awards, leadership
│   │   ├── Contact.tsx        # Contact form and channels
│   │   ├── Experience.tsx     # OxiqAI internship timeline
│   │   ├── Footer.tsx         # Social links, copyright, back-to-top
│   │   ├── Hero.tsx           # Intro, CTAs, and live metric highlights
│   │   ├── Navbar.tsx         # Responsive sticky header
│   │   ├── Projects.tsx       # Filterable projects grid
│   │   └── Skills.tsx         # Grouped technical skill pills
│   ├── data/
│   │   └── portfolio.ts       # Typed content data source
│   ├── lib/
│   │   └── utils.ts           # Classnames utility
│   └── types/
│       └── index.ts           # TypeScript interfaces
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## 📝 Customization

All text content, project details, and contact links are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts). To update your details or project descriptions, edit that file directly.

---

## 📄 License

MIT License © 2026 Pallavi K P.
