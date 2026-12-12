# SkillSwap – Peer-to-Peer Skill Exchange Ecosystem

SkillSwap is a full-stack MERN SaaS-style platform where learners and mentors connect to exchange knowledge and skills collaboratively without necessarily paying money. Every member can act as both a teacher and a learner.

Built following the **16-Day SECE Winter Internship Master Plan (2026–2027)** and its **WAPT Security Checklist**.

---

## Core Architecture

- **Frontend (`client/`)**: React 19, Vite, ES6+, Tailwind CSS & Shadcn UI *(Day 2)*, React Router DOM & Axios *(Day 4)*, React Hook Form & Zod *(Day 3)*, Socket.IO Client *(Day 10)*.
- **Backend (`server/`)**: Node.js, Express.js REST API, Helmet & CORS *(Day 5)*, Mongoose + MongoDB Atlas *(Day 6)*, Multer + Cloudinary *(Day 7)*, JWT + HttpOnly Cookies + bcrypt + RBAC *(Day 8)*, AI Proxy + Rate Limiting *(Day 9)*, Socket.IO + Winston Audit Logs *(Day 10)*, Pinecone RAG *(Day 15)*.
- **Testing & DevOps**: Jest + Supertest + Postman + npm audit + Snyk *(Day 11)*, Multi-stage Docker + Docker Compose *(Day 12)*, Vercel + Render + MongoDB Atlas HTTPS *(Day 13)*, GitHub Actions CI/CD *(Day 14)*.

---

## Project Structure

```text
skillswap-sece/
├── client/                  # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   ├── skills/
│   │   │   ├── matching/
│   │   │   ├── requests/
│   │   │   ├── chat/
│   │   │   └── notifications/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                  # Node.js + Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── sockets/
│   ├── tests/
│   ├── utils/
│   ├── app.js
│   ├── index.js
│   └── package.json
├── .github/workflows/       # CI/CD pipelines (Day 14)
├── .env.example             # Environment variable template
├── .gitignore
├── DEVELOPMENT_PROGRESS.md  # 16-day incremental log
├── WAPT_CHECKLIST.md        # Security verification checklist
└── README.md
```

---

## Quick Start (Day 1)

1. Copy `.env.example` to `server/.env` and `client/.env` as needed (never commit `.env` files).
2. Install dependencies:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
3. Run the backend (port `5000`):
   ```bash
   cd server && npm run dev
   ```
4. Run the frontend (port `5173`):
   ```bash
   cd client && npm run dev
   ```
5. Verify ES6+ skill utilities:
   ```bash
   cd server && npm run verify:utils
   ```
