<div align="center">
  <img src="assets/cover.svg" alt="YadakB2B Automotive Parts Hub cover" width="100%" />

  # YadakB2B Automotive Parts Hub

  **Technical-code search, procurement workflows, commerce, and ERP synchronization in one B2B portal.**

  [English](README.md) · [فارسی](README.fa.md) · [العربية](README.ar.md)

  ![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge) ![Status](https://img.shields.io/badge/Status-Portfolio%20implementation-0F766E?style=for-the-badge)
</div>

## ✨ Overview

B2B automotive-parts portal with technical-code search, RFQ, quick order, cart, customer dashboard, WooCommerce order flow, Sepidar sync, and AI assistance.

This repository is presented as a **full-stack commerce prototype** for a company engineering portfolio. The documentation separates implemented behavior from production recommendations so reviewers can quickly understand the scope.

## 🚀 Key capabilities

- Advanced technical-code product search
- Product grid and detailed fitment views
- RFQ and quick-order workflows
- Cart and WooCommerce order simulation
- Customer dashboard and order visibility
- Sepidar synchronization terminal and AI assistant

## 🧭 Architecture

<img src="assets/architecture.svg" alt="Conceptual architecture" width="100%" />

## 🧰 Technology stack

**React 19, TypeScript, Vite 6, Tailwind CSS 4, Motion, Lucide Icons, Express, Recharts, Google Gemini SDK**

## 📁 Repository structure

```text
├── assets/
├── src/
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package-lock.json
├── package.json
├── README.md
├── server.ts
├── tsconfig.json
└── vite.config.ts
```

## ▶️ Run locally

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

```bash
git clone <repository-url>
cd yadakb2b-automotive-parts-hub
npm install
cp .env.example .env
npm run dev
```

> For frontend-only demonstrations, the environment file can remain unused. Never commit real secrets.

## 🔐 Environment variables

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Server-side Gemini API access |
| `APP_URL` | Public application URL |

## 📜 Available scripts

| Command | Action |
|---|---|
| `npm run dev` | `tsx server.ts` |
| `npm run build` | `vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs` |
| `npm run start` | `node dist/server.cjs` |
| `npm run clean` | `rm -rf dist server.js` |
| `npm run lint` | `tsc --noEmit` |

## 🔌 API surface

- `GET /api/wc/products`
- `POST /api/wc/orders`
- `POST /api/sepidar/sync`
- `POST /api/gemini/chat`

## 🧪 Current repository profile

| Item | Value |
|---|---|
| Source files | 29 |
| Code files | 20 |
| Approximate code lines | 7,871 |
| Application type | Full-stack commerce prototype |
| Documentation languages | English, Persian, Arabic |

## 🛡️ Security and production note

WooCommerce, Sepidar, inventory, pricing, and AI behavior are demonstration integrations. Production use requires authenticated APIs, ERP contracts, stock reservation, tax/invoice rules, reliable queues, and observability.

Sensitive values have been removed or replaced with safe placeholders in this GitHub-ready package. Review `SECURITY.md` before publication.

## 🗺️ Recommended next steps

1. Add automated unit, integration, and end-to-end tests.
2. Add CI for type checking, build verification, and dependency review.
3. Document deployment, monitoring, backup, and rollback procedures.
4. Replace demo data and simulated integrations with governed services.
5. Add the organization’s approved license and branding information.

## 📄 License

No open-source license has been selected in this package. See `LICENSE-NOTICE.md` before making the repository public.
