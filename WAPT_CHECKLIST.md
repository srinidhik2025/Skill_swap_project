# SECE WAPT Security Verification Checklist – SkillSwap

> **Policy:** No item may be marked `[x] Verified` until it is implemented AND tested with verifiable evidence.

---

## A. Authentication and Access Control
- [ ] Strong password policy enforced (client & server Zod validation) — *Target: Day 3 / Day 8*
- [ ] Secure password hashing with bcrypt (>= 10 salt rounds) — *Target: Day 8*
- [ ] Role-Based Access Control (Member, Admin, Guest) enforced on backend — *Target: Day 8*
- [ ] Unauthorized access prevention (401/403 responses verified) — *Target: Day 8*
- [ ] Session timeout & JWT expiration enforced — *Target: Day 8*
- [ ] Secure logout clearing HttpOnly cookies — *Target: Day 8*
- [ ] Object ownership validation on all user-owned resources — *Target: Day 6 / Day 8*

## B. OWASP Top 10 Verification
- [ ] Broken access control prevention (IDOR tests pass) — *Target: Day 11*
- [ ] HTTPS enforced in production deployment — *Target: Day 13*
- [ ] No hardcoded secrets (`.env` excluded via `.gitignore`, verified via scan) — *Day 1 Baseline Created (Full audit Day 11)*
- [ ] NoSQL injection defense & sanitized database queries — *Target: Day 6*
- [ ] Helmet security headers configured and verified — *Target: Day 5*
- [ ] Masked production error responses (no stack traces leaked) — *Target: Day 5*
- [ ] Dependency auditing (`npm audit` & Snyk) clean / triaged — *Target: Day 11 / Day 14*
- [ ] Protected CI/CD pipeline & branch protection documented — *Target: Day 14*
- [ ] Login and admin audit logs persisted via Winston — *Target: Day 10*
- [ ] SSRF prevention via domain allowlisting for external URLs — *Target: Day 4*

## C. Input Validation
- [ ] Server-side Zod schema validation on all endpoints — *Target: Day 5 / Day 6*
- [ ] Client-side React Hook Form + Zod validation — *Target: Day 3*
- [ ] File extension filtering (PDF, PNG, JPG, WEBP only) — *Target: Day 7*
- [ ] MIME type validation on uploads — *Target: Day 7*
- [ ] Maximum 5 MB file size limit enforced in Multer — *Target: Day 7*

## D. API Security
- [ ] Authentication middleware protecting private routes — *Target: Day 8*
- [ ] Express rate limiting configured (auth, AI, general API) — *Target: Day 9*
- [ ] Strict CORS origin allowlist configured — *Target: Day 5 / Day 13*
- [ ] Environment variable validation at startup — *Day 1 Initiated (`server/config/env.js`)*

## E. Deployment & Container Security
- [ ] Separate development and production configurations — *Target: Day 12 / Day 13*
- [ ] Non-root Docker execution for frontend and backend — *Target: Day 12*
- [ ] No exposed configuration files or `.env` in Docker images (`.dockerignore`) — *Target: Day 12*
- [ ] Secure production deployment (Vercel + Render + MongoDB Atlas) — *Target: Day 13*

## F. AI & RAG Security
- [ ] AI API keys isolated strictly to Express backend — *Target: Day 9*
- [ ] AI inputs and outputs sanitized against prompt injection / XSS — *Target: Day 9*
- [ ] Rate-limiting enforced on AI endpoints — *Target: Day 9*
- [ ] RAG multi-tenant document isolation via userId metadata filtering — *Target: Day 15*
