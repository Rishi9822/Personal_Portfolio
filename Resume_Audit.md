# Resume audit, 26 December 2026

## 1. Fix these before you apply

1. **Dr. Shiv Clinic exposes patient data (from the code).** `verifyAdminAuth` is defined but never applied. Listing appointments, changing their status and editing the schedule need no login (`Server/routes/appointmentRoutes.js`, `scheduleRoutes.js`). The site is live. I did not probe the live server.
2. **`Server/.env` is committed** in that repository. It is private, but rotate the secrets and untrack the file.
3. **Apna Kabadiwala** checks the admin password in the browser (it is written into the frontend code) and its admin APIs have no login. The domain did not resolve today; fix it or take the backend down.
4. **Your live portfolio contradicts your certificates.** It shows VirtuNexa as Jan–Mar 2024 (certificate: Feb–Mar 2025), MotionCut as Apr–Jun 2024 (certificate: Feb–Mar 2025) and freelancing from Jun 2024 (first client commit: Jul 2025). Its TimetableIQ and eArchitect GitHub links go to private repositories. I left the portfolio link off the resume; add it back once fixed.

## 2. What changed from your old resume

| Old | New | Why |
|---|---|---|
| VirtuNexa: React/Node/MongoDB apps, 10+ REST APIs, JWT, RBAC | Front-end internship with HTML, CSS, JavaScript | The certificate says *virtual Front-End Developer Intern*; the task repositories are static pages. This was the biggest risk on the old resume. |
| 3+ client apps, 95% client satisfaction, on-time delivery | Clinic system, scrap-pickup site, agency site | Two client sites found; no source for the percentage. |
| "100% data isolation", ">90% scheduling accuracy", 15+ APIs, 4 roles | 150+ endpoints, 30+ models, 5 roles, 370+ tests | No baseline for the percentages; the real scope is far larger. |
| Floor planner: 78–91% utilisation, Node.js gateway | 99.2% rooms placed; 74.3% vs 50.6% area use | Newer, defined measurement; the current code has no Node gateway. |
| Two-column design with icons and a banner | One column, no graphics or tables | Safer for applicant tracking systems. |
| Not mentioned | ReviewPlatform, PostgreSQL, MotionCut, HackerRank | Found in your files. |

## 3. Technical audit

### TimetableIQ (formerly SmartTable): strongest full-stack evidence
- **Problem and users:** timetabling and academic administration for schools and colleges.
- **Stack:** React, TanStack Query, dnd-kit; Express 5, Mongoose; Stripe, Brevo, Gemini, Groq, OpenRouter. Netlify and Render.
- **Backend and data:** 160 route definitions, 33 Mongoose models, institution-scoped tenancy, cascading organisation deletion.
- **Security:** JWT, tokens rejected after a password change, role middleware, per-endpoint rate limits, email verification.
- **Hard parts:** greedy plus augmenting-path solver, validation and repair of AI output, webhook ordering and retries, exam seating.
- **Beyond CRUD:** scheduling algorithm and real billing lifecycle.
- **Tests run today:** 299 server and 75 client, all passing.

### eArchitect: strongest engineering and problem-solving evidence
- **Problem and users:** floor plans for irregular residential plots.
- **Stack:** Python, FastAPI, Pydantic, Shapely; React and three.js client; FastAPI estimator. Dockerfiles; no public deployment found.
- **Data and auth:** none by design. The engine is stateless and the client stores projects in the browser.
- **Hard parts:** area-based polygon cuts, slicing trees, simulated-annealing search, independent validator, two floors, plan editing.
- **Beyond CRUD:** computational geometry with a measured evaluation.
- **Tests:** a full engine run on 26 December 2026 gave 665 passed, 3 failed and 2 skipped (670 tests), so "650+ engine tests" holds. Engine files were being edited during the run, so it does not describe one fixed version of the code. All three failures are on notched or concave plots. Run the same day: 230 frontend and 49 estimator tests, all passing (14 frontend tests timed out until run one file at a time).

### ReviewPlatform: SQL and Python backend evidence
- **Problem and users:** local businesses collecting Google reviews through QR codes and NFC cards.
- **Stack:** React; FastAPI, SQLAlchemy 2, Alembic, PostgreSQL, Redis; Cloudinary, Brevo; Docker Compose.
- **Security and logic:** cookie sessions with CSRF, account throttling, subscription lifecycle, scheduled monthly reports, PDF/Excel export.
- **Your part (git):** nearly all of the frontend; backend work mainly in two commits of 25 December. Jai Patel wrote much of the backend.
- **Tests:** present (pytest, Vitest, Playwright); I did not run them.

### Client and agency sites: evidence of delivery
- **Dr. Shiv Clinic:** booking, tracking IDs, admin dashboard, status emails. Live. You wrote most of it. See the security issue above.
- **Apna Kabadiwala:** pickup booking, admin panel, Cloudinary, English/Hindi. Shared with Jai Patel.
- **Sellestial Devs:** best-secured of the three (refresh-token rotation, rate limits, Zod, optional IP allowlist). Live.

## 4. Priorities and exclusions

**Order:** TimetableIQ (depth and live demo), then eArchitect (algorithms and public code), then ReviewPlatform (shared work, fewer bullets). Projects come before experience because they are your stronger evidence.

**By target role**
- **Backend:** lead with API size, webhooks, sessions, PostgreSQL.
- **Full-stack or MERN:** TimetableIQ and the client sites.
- **Graduate software engineer:** eArchitect's algorithm and measurements, SPARK award; consider putting eArchitect first.

**Left out**
- Hackathonix (two-day team build), Roomiplan and the older eArchitect (superseded), task repositories, WareHouseTracker (one commit).
- Knowledge_Network and TA46: no commits under your name.
- SEO, Semrush, CISM practice, phishing, Copilot prompting, Claude 101, AI Fluency, Tata simulation and Nestle certificates.
- Next.js, Redux, MySQL and others on your GitHub profile: I saw no use of them in the projects I read.
- The eArchitect paper: no sign it has been accepted anywhere.
- Apna Kabadiwala link: domain not resolving.

## 5. Please confirm

1. **"Lead developer" on eArchitect.** The paper lists six students; git shows you as the only committer.
2. **The 99.2% / 74.3% / 50.6% figures** come from your unpublished paper. I did not find the 120-case experiment scripts in the engine repository, and the paper says Claude wrote them. Save them and rerun, or remove the figures.
3. **Recent work.** Much of the highlighted code in the three projects was committed in large batches in December. Git cannot show how much you wrote with Claude's help. Keep a bullet only if you can explain it on a whiteboard.
4. **Sellestial Devs:** your role (co-founder?) and whether the clinic and scrap dealer were paying clients.
5. **Build with India semi-finalist, 2025:** no certificate found.
6. **CGPA 7.22** is from your old resume. Your marksheet shows a semester 6 SGPA of 8.19; check the current CGPA.
7. **Java and SQL:** I found only practice code for Java, and SQL mostly through an ORM. Be ready for questions.
8. **TimetableIQ live demo:** I checked only that it loads, not that it runs the latest code.

## 6. Recruiter evaluation

| Area | Score /10 | Comment |
|---|---|---|
| Technical credibility | 8 | Specific and checkable; depends on you defending the depth. |
| Project quality | 9 | Unusual for entry level. |
| Backend strength | 8 | APIs, billing, sessions, two database families. |
| Full-stack strength | 8 | Three React and API products. |
| ATS compatibility | 9 | Simple structure; not tried on a commercial ATS. |
| Readability | 7 | Full page, dense project section. |
| Differentiation | 8 | Geometry engine and SaaS billing stand out. |

**Weaknesses a recruiter may notice**
- Little formal work experience, and no usage or customer numbers.
- The TimetableIQ and ReviewPlatform code is private.
- eArchitect has a few very large commits and stray files (`prof.out`, sample responses), no root README on the web repository, and no live demo.
- No TypeScript, CI pipeline or cloud provider experience shown.

**Best next steps:** fix the security issues; deploy an eArchitect demo; add READMEs with screenshots; add a GitHub Actions test run; make TimetableIQ public after checking its history for secrets.

## 7. Final checks

- One A4 page; the PDF is selectable, searchable and tagged.
- DOCX and PDF contain the same 555 words.
- No tables, text boxes or images.
- Word reported no spelling or grammar errors.
- GitHub, live demo and website links returned HTTP 200. LinkedIn and the email address were not tested.
- Dates checked against your certificates, marksheet and git history. School results and the hackathon are taken from your old resume.
