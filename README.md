# NWRFHP Website

Official website for the **North West Regional Fund for Health Promotion (NWRFHP)** - A public health organization serving communities in Cameroon.

[![CI/CD Pipeline](https://github.com/azempain/NWRFHP-v3/actions/workflows/ci.yml/badge.svg)](https://github.com/azempain/NWRFHP-v3/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-black)](https://nextjs.org/)

## 🚀 Features

- ✅ **Full TypeScript** - Complete type safety across the application
- ✅ **Design System** - Tailwind CSS 4 theme tokens in `src/app/globals.css`
- ✅ **Unit Tests** - Jest & React Testing Library
- ✅ **SEO Optimized** - Auto-generated sitemap and robots.txt
- ✅ **Security Headers** - XSS, clickjacking, and MIME-sniffing protection
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **CI/CD Pipeline** - GitHub Actions for automated testing and deployment

## 📋 Prerequisites

- **Node.js** >= 22
- **pnpm** >= 10

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone https://github.com/azempain/NWRFHP-v3.git
cd NWRFHP-v3
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set the site address (optional)**
```bash
cp .env.example .env.local
```

The site runs without this file. Phone, WhatsApp and email addresses are in `src/config/site.ts`, not in environment variables.

4. **Run development server**
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run tests in watch mode |
| `pnpm test:ci` | Run tests in CI mode |

## 🏗️ Project Structure

```
NWRFHP-v3/
├── .github/
│   └── workflows/           # GitHub Actions CI/CD
├── public/
│   ├── images/              # Static images
│   └── robots.txt           # SEO robots file
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/
│   │   ├── gallery/         # Staff Gallery page
│   │   ├── layout/          # Header and footer
│   │   ├── sections/        # Homepage sections
│   │   ├── shared/          # Shared across pages
│   │   └── ui/              # shadcn/ui primitives in use
│   ├── config/              # Site configuration
│   ├── data/                # Staff, prices, programs, articles and other content
│   └── lib/                 # Utility functions
├── CHANGELOG.md             # What changed and when
├── CLAUDE.md                # Development and design guide
├── jest.config.js           # Jest configuration
├── next.config.js           # Next.js configuration
└── package.json             # Dependencies
```

## 🎨 Design System

Design tokens live in `src/app/globals.css`:
- Primary color: `#0014DC`
- Accent color: `#00d1a7`

## 👤 Staff Gallery

Staff are listed once each in `src/data/staff.ts`. The Staff Gallery (`/gallery`) and the social committee on `/socials` both read from that list. Put photos in `public/images/staff`.

## ✏️ Updating Content

| To change | Edit |
|-----------|------|
| Phone, email, address, key figures | `src/config/site.ts` |
| Service prices | `src/data/uhc-packages.ts`, then `faqs.ts`, `sections.ts` and `how-it-works.tsx`, which repeat them in sentences |
| Programs and sections | `src/data/sections.ts` |
| Articles | `src/data/articles.ts` |
| Activity photos and captions | `src/data/gallery.ts` |

## 🧪 Testing

Run tests with Jest:
```bash
pnpm test:ci
```

## 🔒 Security

- Security headers configured

## 🚀 Deployment

Open a pull request into `main`. Once it is merged, Vercel publishes it to https://www.nwrfundforhealth.org.

## 📄 License

Copyright North West Regional Fund for Health Promotion. All rights reserved.

The code, text and photos may not be copied, changed or reused without written permission.

## 👥 Contact

- Email: nwrfhp@nwrfundforhealth.org
- Phone: +237 651 421 052

---

**Built with ❤️ for better health in Cameroon**
