# Pallavi K P — Personal Portfolio Website

Production-grade personal portfolio website for **Pallavi K P** (GenAI Engineer & Full-Stack Systems Builder). Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**, fully optimized for zero-configuration deployment on **Vercel**.

---

## Key Features & Design Philosophy

- **Human-Crafted Editorial Visual System**: Designed with intentional typographic hierarchy, structural hairline rules, and purposeful whitespace, deliberately avoiding generic AI-generated templates and tropes.
- **Foundry Slate & Precision Cobalt Aesthetic**:
  - Crisp, high-contrast light theme engineered for legibility and clarity.
  - Primary Ground: `#fafbfc` (Drafting Paper White)
  - Surface: `#ffffff`
  - Structural Hairline Borders: `#e2e8f0`
  - High-Contrast Inks: `#0f172a` (Primary Slate) & `#475569` (Secondary Slate)
  - Restrained Signal Accent: `#2563eb` (Precision Cobalt)
- **Distinctive Typography**:
  - **Space Grotesk**: Geometric display grotesque with mechanical terminals for headings.
  - **Plus Jakarta Sans**: Highly legible, balanced workhorse text face for body copy.
  - **JetBrains Mono**: Used strictly for code identifiers and terminal syntax.
- **Architectural Layout Hierarchy**:
  - **Flagship Command-Center Blueprint**: Deep asymmetric showcase for the *War Risk Prediction System (AetherGuard)* with live Celery/Postgres specs, $R^2=0.86$ model gate, and 38.2M+ GDELT event metrics.
  - **Active Live Deployments**: Dedicated showcases for *FoodSafe Intelligence Platform* (GraphRAG) and *TransitOps* (Odoo '26 Hackathon fleet operations platform).
  - **Engineering Systems Ledger**: Clean horizontal partitioned ledger for specialized AI/ML systems and research implementations.
- **Direct Communications Console**: Executive-grade contact channels with one-click email copying, phone/WhatsApp coordinates, and GitHub/LinkedIn profiles.
- **Accessible & Responsive**: Fully responsive across mobile, tablet, and desktop displays, with visible keyboard focus rings (`:focus-visible`) and full respect for `prefers-reduced-motion`.

---

## Tech Stack

- **Framework**: Next.js 14.2 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **Animation**: Framer Motion 11 (restrained to an orchestrated hero mount reveal)
- **Icons**: Lucide React
- **Fonts**: Space Grotesk & Plus Jakarta Sans via `next/font/google`

---

## Featured Systems & Engineering Highlights

1. **War Risk Prediction System (AetherGuard)**: Real-time 3D geospatial intelligence platform processing 38.2M+ GDELT events across 703 country pairs with LightGBM/XGBoost ($R^2=0.86$).
2. **FoodSafe Intelligence Platform**: Enterprise GraphRAG compliance engine using Neo4j, Qdrant, Google Gemini 5-agent suite, PaddleOCR, and GLiNER.
3. **TransitOps Platform**: Full-stack fleet operations platform with strict service-layer business rules, 73 passing E2E tests, and AI Dispatch Copilot (Odoo Hackathon '26).
4. **Multimodal Behavioral Observability Engine**: Real-time triage combining DistilRoBERTa sentiment analysis, keystroke telemetry, and acoustic voice signals with sub-millisecond inference (0.1ms).
5. **Pathogen Detection Diagnostic System**: Tri-modal diagnostic pipeline achieving 96.7% accuracy (malaria) and 94.2% accuracy (DNA pathogens); co-authored IEEE-format research paper.
6. **Blockchain-Based ML Data Sharing**: Decentralized training data protocol using Solidity, Hardhat, IPFS/Pinata, and Microsoft 0xDeCA10B research.
7. **Automated Video Dubbing System**: End-to-end pipeline with Whisper, IndicTrans2, edge-tts, and FFmpeg visual zero-re-encoding.

---

## Local Development Setup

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

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

### 3. Build for Production

```bash
npm run build
npm run start
```

---

## Project Structure

```
├── public/
│   ├── avatar.svg             # Monogram / abstract avatar
│   └── resume.pdf             # Downloadable resume document
├── src/
│   ├── app/
│   │   ├── globals.css        # Core design tokens and base styles
│   │   ├── layout.tsx         # Root layout with Google Fonts
│   │   ├── opengraph-image.tsx# Dynamic OG image generator
│   │   ├── page.tsx           # Single-page assembly
│   │   ├── robots.ts          # SEO crawler rules
│   │   └── sitemap.ts         # SEO sitemap index
│   ├── components/
│   │   ├── ui/
│   │   │   └── SectionHeading.tsx # Standardized section header
│   │   ├── About.tsx          # Background, education & engineering pillars
│   │   ├── Achievements.tsx   # IEEE publication, awards, leadership
│   │   ├── Contact.tsx        # Direct communication channels
│   │   ├── Experience.tsx     # OxiqAI internship timeline & impact
│   │   ├── Footer.tsx         # Direct links, copyright, and back-to-top
│   │   ├── Hero.tsx           # Intro, CTAs, and profile focus dossier
│   │   ├── Navbar.tsx         # Clean masthead with sticky navigation
│   │   ├── Projects.tsx       # Flagship blueprint & systems ledger
│   │   └── Skills.tsx         # Grouped technical skill chips
│   ├── data/
│   │   └── portfolio.ts       # Typed portfolio content data source
│   ├── lib/
│   │   └── utils.ts           # Utility functions
│   └── types/
│       └── index.ts           # TypeScript data interfaces
├── next.config.mjs
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## License

MIT License © 2026 Pallavi K P.
