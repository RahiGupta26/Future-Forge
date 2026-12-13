<!-- ✦ FUTURE FORGE README ✦ -->

<div align="center">

![Future Forge Hero Banner](./docs/images/01-hero-light.png)

# ✦ FUTURE FORGE ✦

### The interactive simulator for **tech careers**. Explore. Simulate. Prepare. Ship your roadmap.

[![Runs in the Browser](https://img.shields.io/badge/14_Tech_Tracks-Interactive_Simulator-black?style=for-the-badge&labelColor=ebb956&color=141210)](.)
[![React 19](https://img.shields.io/badge/React_19-Vite_8-black?style=for-the-badge&labelColor=efb8c3&color=141210)](.)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-Career_Mentor-black?style=for-the-badge&labelColor=ebb956&color=141210)](.)
[![100% Free](https://img.shields.io/badge/100%25_Free-Open_Code-black?style=for-the-badge&labelColor=f7f0d4&color=141210)](.)

---

> *"Don't just guess your future career — simulate it today. Experience the skills, Indian Rupee salary growth, daily routines, and AI mentorship before you invest years into a path."*

</div>

---

## ⚡ What even is Future Forge?

Picture a flight simulator — **built for tech careers instead of airplanes**. That's **Future Forge**.

Instead of reading vague blog posts or generic career advice, you step directly inside **14 interactive tech roles**. Inspect **120+ mapped skills**, track Indian Rupee (₹) compensation growth from Fresher to Principal/Lead, walk through a realistic hour-by-hour daily routine, chat with a role-aware **Gemini AI Career Mentor**, and benchmark your resume against your **live GitHub repositories**.

**No signup paywall to simulate. No spreadsheets to decode. Just interactive career clarity.**

Future Forge is built for **students, self-taught developers, career switchers, freshers, and college cohorts** looking at a confusing tech landscape and thinking: *"Show me what the job actually looks like."*

---

## 🎬 Launch Experience — Reload to Hero

> *Every session opens with a custom cream-and-ink `#edeee5` preloader inspired by `auge-xp.com` — curved black dome wipe, `mix-blend-mode: difference` color inversion, subtitle scramble decode, monospace counter `000 → 100`, and an upward Hero reveal (with automatic skip under `prefers-reduced-motion`).*

<div align="center">

![Future Forge Preloader to Hero Transition](./docs/images/preloader-to-hero.gif)

</div>

| Cream Stage (`#edeee5` + Pure Ink Black) | Curved Black Dome Inversion |
| :---: | :---: |
| ![Cream Preloader Stage](./docs/images/00-preloader-cream.png) | ![Black Dome Split Transition](./docs/images/00-preloader-dome.png) |

---

## 🖼️ It looks like this

### 01 · The Landing Hero — *Forge Your Future With Future Forge*

> *Crossed Neoflux marquee ribbons, typewriter headline, instant quick-jump CTAs, and verified 14+ / 120+ / 100% live counters.*

![Future Forge Landing Hero](./docs/images/01-hero-light.png)

---

### 02 · Why Future Forge — *Visual simulation beats generic advice*

![Why Future Forge Platform Cards](./docs/images/02-why-future-forge.png)

---

### 03 · Career Explorer — *14 Tracks in Light & Dark Neoflux Themes*

> *Search by skill or title, filter across 5 categories (`Development`, `Data & AI`, `Cloud & Security`, `Design`, `Creative`), and bookmark favorite roles cleanly in Redux.*

![Careers Explorer Dark Theme](./docs/images/03-careers-dark.png)

---

### 04 · Interactive Simulator — *8 deep-dive tabs per career*

> *From Core Skills & ₹ Salary Growth curves to Daily Routine schedules, Projects, 10-year Timelines, Interview Prep, and Live Dev.to Industry Trends.*

![Simulator Dashboard Software Engineer](./docs/images/04-simulator-dashboard.png)

---

### 05 · AI Career Mentor — *Powered by Google Gemini*

> *Switch specialization context between General Tech Careers or any specific track, click starter prompts, or ask real-world roadmap and interview questions.*

![AI Career Mentor Chat](./docs/images/05-ai-mentor.png)

---

### 06 · Resume & GitHub Analyzer — *Verify your real project skills*

> *Protected workspace (`ProtectedRoute`): paste resume text, connect any public GitHub username via the GitHub REST API, and compute live skill-match gaps.*

![ATS Resume and GitHub Analyzer](./docs/images/06-resume-analyzer.png)

---

### 07 · Wall of Love — *Sticky scroll layout + user carousel*

![Wall of Love Testimonials](./docs/images/07-wall-of-love.png)

---

### 08 · Transparent Pricing — *Built around ₹0 Starter in India*

![INR Pricing Section](./docs/images/08-pricing-inr.png)

---

## ✨ Features

### 🎮 Simulate Careers Inside-Out

Each career track opens an **8-tab Interactive Simulator Dashboard**:

- 🎯 **Skills Roadmap** — Categorized core, specialized, and foundational competencies (`120+` skills mapped)
- 💰 **Salary Growth** — Experience-tier compensation charts tailored to Indian Rupee (`₹`) tech bands
- 🏢 **Top Companies** — Hiring ecosystems, product companies, and role expectations
- 🕐 **Daily Routine** — Realistic hour-by-hour day-in-the-life timeline for that role
- 📁 **Required Projects** — Hands-on portfolio builds graded from Beginner to Advanced with target stacks
- 📅 **Career Timeline** — Year-by-year progression milestones from Junior to Staff / Lead
- 🧩 **Interview Prep** — Role-focused technical topics and preparation checklists
- 🌐 **Live Tech Trends** — Fresh real-time articles fetched by role tag from the **Dev.to API** with search & pagination

---

### 🧠 AI Guidance & GitHub-Backed Resume Scoring

- 🤖 **Gemini Career Mentor (`/mentor`)** — Calls `gemini-flash-lite-latest` with track context awareness
- 🐙 **GitHub Portfolio Integration (`/resume`)** — Inspects public GitHub profiles & top 6 updated repos (`https://api.github.com/users/:username`) to boost ATS compatibility scores
- 🔒 **Protected Route Flow (`/login` · `/signup`)** — Instant Demo Student one-click fill, session storage persistence, and user avatar initials in the navbar

---

### ❤️ Saved Tracks, Bookmarks & Dual Themes

- 📌 **Redux Toolkit Bookmarks (`bookmarksSlice`)** — Save/remove careers from anywhere, inspect the badge count and quick-jump drawer in the Navbar, persisted in `localStorage`
- 🌗 **Neoflux Light & Dark Modes (`ThemeContext`)** — Instant toggle between Warm Cream (`#F7F0D4`) light mode and Ink/Gold (`#141210` / `#EBB956`) dark mode

---

## 🗂️ Tracks — 14 Simulated Tech Careers

Future Forge ships with **14 complete career simulations**, each loaded with custom roadmaps, ₹ salary tiers, daily routines, projects, and interview checklists:

| # | Track | Category | Focus |
|---|---|---|---|
| 01 | **Software Engineer** | Development | Build the digital world, one line of code at a time |
| 02 | **Web Developer** | Development | Ship complete modern websites and full-stack web apps end-to-end |
| 03 | **Frontend Developer** | Development | Craft fast, accessible, interactive browser interfaces |
| 04 | **Backend Developer** | Development | Engineer reliable APIs, databases, and distributed services |
| 05 | **Mobile App Developer** | Development | Build apps that live in millions of pockets worldwide |
| 06 | **Vibe Coding Builder** | Development | Turn ideas into shipped products fast with AI-native workflows |
| 07 | **AI Engineer** | Data & AI | Architect LLM applications, RAG systems, and intelligent agents |
| 08 | **Machine Learning Engineer** | Data & AI | Train, optimize, and deploy predictive models at scale |
| 09 | **Data Scientist** | Data & AI | Turn raw data into powerful insights that drive decisions |
| 10 | **Data Analyst** | Data & AI | Transform business metrics into clear stories and dashboards |
| 11 | **Cloud Architect** | Cloud & Security | Design and build the infrastructure that powers the internet |
| 12 | **Cybersecurity Analyst** | Cloud & Security | Protect the digital world from threats and vulnerabilities |
| 13 | **UX/UI Designer** | Design | Craft beautiful experiences that users love |
| 14 | **Video & Content Editor** | Creative | Shape pacing, motion, and sound into unforgettable stories |

---

## 🏗️ How Future Forge Works — Architecture

All simulation datasets and UI state run client-side with live external enrichment:

```
   User Picks a Career Track (/careers)
                  ↓
   Structured Career Graph (src/data/careerData.js)
   + Redux Bookmarks + Auth/Theme Contexts (localStorage)
                  ↓
   Live API Enrichment (optional / real-time)
   ├── Google Gemini API  → Role-aware AI Mentor (/mentor)
   ├── GitHub REST API    → Public repo skill check (/resume)
   └── Dev.to Articles    → Role-tagged industry trends
                  ↓
   Interactive Simulator Dashboard (/careers/:careerId)
```

| Layer | Implementation |
|---|---|
| **Track Data** | Typed JS modules (`src/data/careerData.js`) |
| **Bookmarks State** | Redux Toolkit (`bookmarksSlice` + `localStorage`) |
| **Auth & Theme** | React Context (`AuthContext`, `ThemeContext`) |
| **Lint & CI** | Oxlint (`0 warnings`) + GitHub Actions CI |

---

## ⚙️ The Simulator Workspace — A Tour

```
┌───────────────────────────────────────────────────────────────────────────┐
│  Navbar: Brand · Home · Careers · Mentor · Analyzer · Saved(♥) · Theme    │
├───────────────────────────────────────────────────────────────────────────┤
│  Career Banner: [Icon] Career Title + Tagline · [Ask Mentor] [Scan Resume]│
├───────────────────────────────────────────────────────────────────────────┤
│  8-Tab Switcher:                                                          │
│  [Skills Roadmap] [Salary Growth] [Companies] [Daily Routine]             │
│  [Projects]       [Timeline]      [Interview] [Live Tech Trends]          │
├───────────────────────────────────────────────────────────────────────────┤
│  Active View: Visual charts, timelines, skill chips, or live Dev.to feed  │
└───────────────────────────────────────────────────────────────────────────┘
```

---

## 🚦 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/RahiGupta26/Future-Forge.git
cd Future-Forge

# 2. Install dependencies
npm install

# 3. Configure your Gemini API key (optional for UI exploration, required for AI Mentor replies)
cp .env.example .env
# Edit .env -> VITE_GEMINI_API_KEY=your_gemini_api_key_here

# 4. Start the dev server
npm run dev

# 5. Run linter and production build checks
npm run lint
npm run build
```

---

## 🗺️ Pages & Navigation

| Route | Component | What's there |
|---|---|---|
| `/` | `HomePage` | Preloader launch, Hero ribbons, companies ticker, features, INR pricing, Wall of Love, FAQ |
| `/careers` | `CareersPage` | Searchable, filterable grid of all 14 tracks with Redux heart bookmarks |
| `/careers/:careerId` | `SimulatorPage` | Deep 8-tab interactive simulator + direct jumps to AI Mentor & Resume Analyzer |
| `/mentor` | `MentorPage` | Google Gemini AI Career Mentor with role selector & prompt starters |
| `/resume` | `ResumePage` | Auth-protected ATS Resume matcher & public GitHub repo language verifier |
| `/login` | `LoginPage` | Sign-in form with instant Demo Student autofill |
| `/signup` | `SignUpPage` | Account registration saved in `localStorage` |

---

## 🧱 Built With

| Technology | Role |
|---|---|
| [React 19](https://react.dev/) | UI architecture & component rendering |
| [Vite 8](https://vite.dev/) | Lightning-fast dev server and production bundler |
| [React Router v7](https://reactrouter.com/) | Client-side routing and `ProtectedRoute` guards |
| [Redux Toolkit](https://redux-toolkit.js.org/) | Global bookmark persistence (`bookmarksSlice`) |
| [Oxlint](https://oxc.rs/) | Zero-warning linting enforced in GitHub Actions CI |
| [Google Gemini API](https://ai.google.dev/) | Conversational tech career mentorship |
| [GitHub REST API](https://docs.github.com/en/rest) | Repository language verification in Resume Analyzer |
| [Dev.to API](https://developers.forem.com/api) | Live career-tagged engineering articles |

---

## 📐 Philosophy

1. **Experience before commitment.** Reading a job description tells you keywords; walking through a career timeline, salary trajectory, and daily schedule lets you feel the fit.
2. **Real feedback over fluff.** Combine ATS keyword gaps with live GitHub repository scanning and interactive AI Q&A to see exactly what to build next.
3. **Craft in every interaction.** From Neoflux tactile shadow-press cards and crossed marquee ribbons to the `mix-blend-mode: difference` cream-and-ink preloader, UI polish makes career planning energizing instead of exhausting.

---

<div align="center">

---

### Stop guessing your career path.
## ✦ Start simulating your future. ✦

---

*14+ Career Paths · 120+ Skills Mapped · 100% Free & Visual*

**Future Forge — Interactive Career Simulator**

</div>
