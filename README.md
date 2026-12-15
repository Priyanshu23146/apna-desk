<div align="center">

# 🖥️ Apna Desk

**A multi-tenant complaint, notice & schedule management platform for organizations.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma-4169E1?logo=postgresql&logoColor=white)](https://www.prisma.io/)
[![Deployed on Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](#-license)

[Live Demo](#-live-demo--screenshots) · [Features](#-key-features) · [Setup](#-local-setup--installation) · [Deploy](#-deployment-on-vercel) · [Contribute](#-contributing)

</div>

---

## 📖 Overview

**Apna Desk** is a B2B SaaS platform that gives schools, hospitals, and companies one place to run their internal operations. Members raise and track complaints, admins manage departments and publish notices, and managers build schedules, including by uploading a photo of a timetable or shift roster and letting AI extract it.

**The problem it solves:** issues, announcements, and rosters usually live in scattered chats, paper notices, and spreadsheets. Apna Desk replaces that with a transparent, role-based workflow where every organization has its own isolated workspace.

---

## ✨ Key Features

- 🏢 **Multi-tenant organizations**: each client gets its own organization, departments, and users.
- 🔐 **Role-based access control**: `SUPER_ADMIN`, `ORG_ADMIN`, `DEPT_ADMIN`, `STAFF`, and `MEMBER`, enforced on both API routes and frontend routes.
- 📣 **Complaint management**: raise complaints, comment, upvote, and track status (Pending → resolved) with search, filters, sorting, and pagination.
- 📌 **Notice board**: publish notices scoped by visibility (organization-wide, department, staff-only, or dept-admin-only).
- 📅 **Schedules & attendance**: manage classes, shifts, and duties with a universal schedule/attendance model.
- 🤖 **AI schedule import**: upload a timetable or roster image and Google Gemini extracts it into structured schedule entries.
- 📊 **Analytics dashboard**: charts for complaint trends, built with Recharts.
- 🛠️ **Super Admin panel**: onboard clients, upgrade subscription plans, and manage tenants.
- 📧 **Email notifications**: complaint confirmations sent via Nodemailer.
- 🌗 **Dark / light theme** toggle.
- 🛡️ **Security basics**: Helmet, rate-limited auth endpoints, bcrypt password hashing, JWT auth, Zod request validation, and forced password change on first login.

---

## 🧰 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7, Axios, Recharts, Lucide Icons |
| **Backend** | Node.js, Express, TypeScript, Zod, JWT, Multer, Nodemailer |
| **Database** | PostgreSQL with Prisma ORM |
| **AI** | Google Gemini (`@google/generative-ai`) |
| **Deployment** | Frontend on **Vercel** · Backend on any Node host (Render, Railway, etc.) |

---

## 📁 Folder Structure

```
apna-desk/
├── Backend/
│   ├── prisma/
│   │   ├── migrations/          # Database migrations
│   │   ├── schema.prisma        # Data models (Organization, User, Complaint, Notice, Schedule…)
│   │   └── seed.ts              # Creates the initial Super Admin
│   ├── src/
│   │   ├── config/              # Prisma client setup
│   │   ├── constants/           # Role definitions
│   │   ├── controllers/         # Request handlers
│   │   ├── middlewares/         # auth, RBAC, validation, error handling
│   │   ├── routes/              # Express routers (/api/*)
│   │   ├── services/            # Email, AI (Gemini), analytics
│   │   ├── validators/          # Zod schemas
│   │   └── index.ts             # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── Frontend/
│   ├── public/                  # Favicon & static icons
│   ├── src/
│   │   ├── assets/              # Images & SVGs
│   │   ├── components/          # Reusable UI (Sidebar, NoticeBoard, modals, panels…)
│   │   ├── context/             # Theme context
│   │   ├── pages/               # Landing, Login, Signup, Dashboard, Admin, SuperAdmin…
│   │   ├── api.ts               # Axios instance & interceptors
│   │   ├── App.tsx              # Routes
│   │   ├── main.tsx             # App entry
│   │   └── index.css            # Tailwind styles
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
└── postman/                     # API collections
```

---

## 🚀 Local Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) 20+ and npm
- [PostgreSQL](https://www.postgresql.org/) running locally (or a hosted instance)
- A [Gemini API key](https://aistudio.google.com/) *(only needed for AI schedule import)*
- A Gmail account with an [app password](https://support.google.com/accounts/answer/185833) *(only needed for email notifications)*

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/apna-desk.git
cd apna-desk
```

### 2. Set up the backend

```bash
cd Backend
npm install
```

Create a `Backend/.env` file:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/online_complaint_system"
JWT_SECRET="replace-with-a-long-random-string"
PORT=5000

# Optional features
GEMINI_API_KEY="your-gemini-api-key"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-gmail-app-password"
```

> ⚠️ The server refuses to start without `JWT_SECRET`.

Run migrations, seed the Super Admin, and start the server:

```bash
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
npm run dev
```

The API runs at **http://localhost:5000**.

> 🔑 The seed script creates `superadmin@platform.local` with a temporary password (see `prisma/seed.ts`). You'll be forced to change it on first login.

### 3. Set up the frontend

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173**. Vite proxies `/api` requests to the backend on port 5000.

### 4. Customize

| What | Where |
| --- | --- |
| Branding, landing page copy | `Frontend/src/pages/Landing.tsx` |
| Theme & global styles | `Frontend/src/index.css`, `Frontend/tailwind.config.js` |
| API base URL | `Frontend/src/api.ts` |
| Roles & permissions | `Backend/src/constants/roles.ts`, `Backend/src/middlewares/rbac.middleware.ts` |
| Data models | `Backend/prisma/schema.prisma` (then run `npx prisma migrate dev`) |

### Useful scripts

| Location | Command | Description |
| --- | --- | --- |
| Backend | `npm run dev` | Start API with hot reload |
| Backend | `npm run build` / `npm start` | Compile TypeScript and run production build |
| Frontend | `npm run dev` | Start Vite dev server |
| Frontend | `npm run build` | Type-check and create production build |
| Frontend | `npm run lint` | Lint with Oxlint |

---

## ☁️ Deployment on Vercel

The **frontend** is deployed to Vercel as a static Vite site. The **backend** is a long-running Express server, so host it separately (Render, Railway, Fly.io, etc.).

1. **Push** the project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and **import** the repository.
3. Configure the project:
   - **Root Directory:** `Frontend`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Every push to `main` triggers a new deployment automatically.

### Before going live, two things to fix

**1. Point the frontend at your hosted backend.** `Frontend/src/api.ts` currently uses `http://localhost:5000/api`. Switch it to an environment variable:

```ts
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:5000/api",
});
```

Then add `VITE_API_URL=https://your-backend.example.com/api` under **Vercel → Project Settings → Environment Variables**.

**2. Enable client-side routing.** Since the app uses React Router, add `Frontend/vercel.json` so deep links like `/dashboard` don't 404 on refresh:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Also restrict CORS in `Backend/src/index.ts` to your Vercel domain instead of allowing all origins.

---

## 🌐 Live Demo & Screenshots

**Live URL:** [![Live Demo](https://img.shields.io/badge/Live_Demo-apna--deskk.vercel.app-success?logo=vercel)](https://apna-deskk.vercel.app) *(replace with your Vercel URL)*

| Landing Page | Member Dashboard |
| :---: | :---: |
| ![Landing Page](docs/screenshots/landing.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Admin Panel | Schedule & Notices |
| :---: | :---: |
| ![Admin Panel](docs/screenshots/admin.png) | ![Schedule](docs/screenshots/schedule.png) |

> 📸 Add your screenshots to `docs/screenshots/` using the filenames above.

---

## 🤝 Contributing

Contributions are welcome!

1. **Fork** the repository.
2. **Create** a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit** your changes:
   ```bash
   git commit -m "feat: add your feature"
   ```
4. **Push** to your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Open a **Pull Request** describing what you changed and why.

Please keep PRs focused, follow the existing code style, and run `npm run lint` and `npm run build` in `Frontend/` before submitting.

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ by **[Priyanshu](https://github.com/Priyanshu23146)**

⭐ If you found this project useful, consider giving it a star!

</div>
