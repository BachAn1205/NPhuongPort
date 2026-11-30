# Three Circles - Creative Studio Website

A clean, modern, pixel-perfect recreation of the **Three Circles** one-page creative studio website, built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**.

---

## 🌟 Highlights & Features

- **Desktop Fixed Sticky Navigation:** Terracotta orange (`#EE5626`) sidebar with smooth ScrollSpy and accordion hover interactions (`01 projects` to `04 contact`), appointment banner, and social links.
- **Mobile Responsive Drawer:** Sticky header bar with brand flower icons and hamburger button triggering a full mobile navigation drawer.
- **Editorial Hero Typography:** High-impact bold headlines featuring layered circle head art, triple-disc lunar crescent moon-phase masks, and a dashed "since 2015" badge.
- **Interactive Projects Showcase:** Featured project card ("the bold coach") plus interactive table rows with thumbnail previews.
- **Founder Letter ("Our Journey & Vision"):** Styled founder note with pinned paperclip graphic, Michael Rey portrait, highlight quote box, and signature.
- **Services Grid:** 6-card interactive grid with custom branding, tags, and a high-contrast dark CTA card.
- **Awards & Infinite Logo Marquee:** 5+ awards table and smooth continuous logo carousel.
- **Impact & Stats:** Window sunset visual background with 3 frosted metric cards (`100+`, `15+`, `95%`).
- **Client Testimonials & Rating:** Staggered testimonial cards with client avatars and a `4.5/5` star trust rating badge.
- **Envelope Contact Form:** Realistic envelope graphical background with a natural language fill-in-the-blank contact sheet.
- **Dark Footer Banner:** Call-to-action banner with booking button, newsletter subscription, and studio contact info.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack, React 19)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography:** Google Fonts via `next/font/google`:
  - `Bricolage Grotesque` (Headings)
  - `Be Vietnam Pro` (Body)
  - `Anonymous Pro` (Monospace & Lineage accents)
- **Icons:** Custom SVGs & Lucide React
- **Language:** TypeScript (Strict Mode)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port indicated in terminal) in your browser.

### 3. Production Build & Quality Check
```bash
# Run lint, typecheck, and build in one command
npm run check

# Or individually:
npm run lint
npm run typecheck
npm run build
```

---

## 📤 Push to GitHub

To push this standalone project to your own GitHub repository:

1. **Create a new repository on GitHub:**
   - Go to [github.com/new](https://github.com/new).
   - Enter a repository name (e.g. `three-circles-studio`).
   - Leave "Initialize this repository with a README" **unchecked** (we already have one).
   - Click **Create repository**.

2. **Initialize Git and Push:**
   Open a terminal in this folder (`D:\three-circles-studio`) and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Three Circles Studio website"
   git branch -M main
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPOSITORY_NAME>.git
   git push -u origin main
   ```

3. **Deploy to Vercel (Optional):**
   - Import your GitHub repository on [Vercel](https://vercel.com/new).
   - Framework preset: `Next.js`.
   - Click **Deploy**!
