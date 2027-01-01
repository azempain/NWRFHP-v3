# NWRFHP Website

Official website for the **North West Regional Fund for Health Promotion (NWRFHP)** - A public health organization serving communities in Cameroon.

[![CI/CD Pipeline](https://github.com/azempain/NWRFHP-v3/actions/workflows/ci.yml/badge.svg)](https://github.com/azempain/NWRFHP-v3/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-black)](https://nextjs.org/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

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

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Phone, WhatsApp and email addresses are in `src/config/site.ts`, not in environment variables.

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
│   │   ├── social/          # Social activities page
│   │   └── ui/              # shadcn/ui primitives in use
│   ├── config/              # Site configuration
│   ├── data/                # Staff, events, sections, news and other content
│   └── hooks/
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

## 🧪 Testing

Run tests with Jest:
```bash
pnpm test
```

## 🔒 Security

- Security headers configured

## 🚀 Deployment

Vercel publishes `main` to https://www.nwrfundforhealth.org.

## 📄 License

MIT License

## 👥 Contact

- Email: nwrfhp@nwrfundforhealth.org
- Phone: +237 651 421 052

---

**Built with ❤️ for better health in Cameroon**
