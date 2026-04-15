# Raman Gupta — Portfolio

A modern, animated developer portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

## 📁 Project Structure

```
raman-portfolio/
├── public/
│   ├── photo.jpg               # Your profile photo
│   └── RamanGupta_Resume.pdf   # Your resume (for download)
├── src/
│   ├── app/
│   │   ├── globals.css         # Global styles + CSS variables
│   │   ├── layout.tsx          # Root layout with metadata
│   │   └── page.tsx            # Main page (assembles all sections)
│   └── components/
│       ├── Cursor.tsx          # Custom animated cursor
│       ├── Navbar.tsx          # Fixed top navigation
│       ├── Hero.tsx            # Hero section with photo + stats
│       ├── Skills.tsx          # Skills grid
│       ├── Experience.tsx      # Work experience timeline
│       ├── Projects.tsx        # Projects card grid
│       ├── Contact.tsx         # Contact form
│       └── Footer.tsx          # Footer
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## ✨ Features

- ⚡ Next.js 14 App Router
- 🎨 Animated custom cursor
- 📱 Fully responsive design
- 🌙 Dark theme with neon green accents
- 🎭 Scroll-triggered fade-in animations
- 📧 Contact form (opens email client)
- ⬇️ Resume download button
- 🖼️ Optimized image with `next/image`

## 🛠 Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS + inline styles
- **Fonts**: Space Grotesk + Syne (Google Fonts)
