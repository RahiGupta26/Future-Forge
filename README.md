# Future Forge — Interactive Career Simulator

![Future Forge Hero Preview](./docs/images/hero-preview.png)

> Don't just guess your future career — **simulate it today**. Explore visual skill trees, salary growth projections, daily work routines, live industry articles, and AI career mentorship across 14 modern tech tracks.

---

## Key Features

- **14 Interactive Career Simulators** (`/careers` & `/careers/:careerId`):
  Explore Software Engineer, Data Scientist, UX/UI Designer, Cloud Architect, Cybersecurity Analyst, Mobile App Developer, AI Engineer, Machine Learning Engineer, Web Developer, Frontend Developer, Backend Developer, Data Analyst, Video & Content Editor, and Vibe Coding Builder.
- **Role Simulation Dashboard** (`src/components/simulator/`):
  - **Skills Roadmap** (`SkillsRoadmap.jsx`) — structured skill trees mapped across tracks (`120+` skills).
  - **Salary Growth & Career Timeline** (`SalaryGrowth.jsx`, `CareerTimeline.jsx`) — compensation progression and milestone planning.
  - **Daily Routine & Projects** (`DailyRoutine.jsx`, `RequiredProjects.jsx`) — realistic day-in-the-life breakdowns and beginner-to-advanced build ideas.
  - **Interview Prep & Top Companies** (`InterviewPrep.jsx`, `TopCompanies.jsx`) — targeted technical prep and company landscapes.
  - **Live Tech Trends** (`LiveTechTrends.jsx`) — real-time articles fetched by role tag from the Dev.to API (`https://dev.to/api/articles`) with debounced search and pagination.
- **AI Career Mentor** (`/mentor`): Interactive guidance chat powered by Google's Gemini API (`gemini-flash-lite-latest`), contextualized per career track or open tech-career questions.
- **Resume & GitHub Profile Analyzer** (`/resume`, protected route): Matches resume skills against target career requirements and inspects public GitHub profiles & recently updated repositories via the GitHub REST API (`https://api.github.com/users/:username`).
- **Redux Bookmarks & Light / Dark Themes**:
  - Save and manage favorite career tracks globally via Redux Toolkit (`bookmarksSlice`) persisted in `localStorage`.
  - Toggle seamlessly between Neoflux Warm Cream light mode (`#F7F0D4`) and Neoflux Dark mode (`#141210` with `#EBB956` accents).
- **Custom Editorial Preloader**: 4-stage `#edeee5` cream-and-black curved dome reveal (`Preloader.jsx`) using `mix-blend-mode: difference` and respecting `prefers-reduced-motion`.

---

## Application Routes

| Route | View | Description |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero showcase, company marquee, features, INR pricing tiers, Wall of Love testimonials, and FAQ |
| `/careers` | `CareersPage` | Searchable & filterable catalog of all 14 career tracks with category filters and bookmarks |
| `/careers/:careerId` | `SimulatorPage` | Full interactive career simulator (roadmap, salary, routine, projects, interview prep, trends) |
| `/mentor` | `MentorPage` | AI Career Mentor conversational chat assistant |
| `/resume` | `ResumePage` | Protected ATS Resume & GitHub match analyzer (`ProtectedRoute`) |
| `/login` / `/signup` | `LoginPage` / `SignUpPage` | Local session authentication backed by `AuthContext` |

---

## Tech Stack

- **Frontend**: React `19` + Vite `8`
- **Routing**: React Router DOM `v7`
- **State Management**: Redux Toolkit + React Redux (`bookmarksSlice`) + React Context (`ThemeContext`, `AuthContext`)
- **APIs**: Google Gemini API (`VITE_GEMINI_API_KEY`), GitHub REST API, Dev.to Articles API
- **Linting & Fonts**: Oxlint (`npm run lint`) · `Geist`, `Space Grotesk`, and `Geist Mono`

---

## Setup Instructions

1. **Pull the latest code:**
   ```bash
   git pull origin main
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` (or create `.env`) in the project root and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Lint and build for production:**
   ```bash
   npm run lint
   npm run build
   ```

---

## Project Structure

```text
Future_Forge/
├── docs/images/hero-preview.png   # README Hero showcase image
├── public/                        # Static SVG icons & favicon
└── src/
    ├── components/
    │   ├── careers/               # CareerSelection & CareerCard (Redux bookmarks)
    │   ├── common/                # Navbar, Footer, Preloader, ProtectedRoute, NeoIcons
    │   ├── landing/               # Hero, WhyFutureForge, Features, PricingSection, Testimonials, FaqSection
    │   ├── mentor/                # AIMentor & ChatMessage
    │   ├── resume/                # ResumeAnalyzer
    │   └── simulator/             # SimulatorDashboard & track simulator modules
    ├── context/                   # AuthContext & ThemeContext
    ├── data/                      # careerData.js (14 career tracks & testimonials)
    ├── pages/                     # Route-level page components
    ├── store/                     # Redux store & bookmarksSlice
    └── styles/                    # Neoflux design tokens, themes, and component CSS
```
