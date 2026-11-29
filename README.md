# Harshvardhan Sathe — Portfolio

React + Vite + Framer Motion + Lucide, styled with custom CSS.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Updating content
Everything (profile, links, skills, experience, projects, achievements) lives in
`src/data/portfolioData.js`. Optional fields start as `null` and the UI hides them until set:

| Field | What it enables |
|---|---|
| `profile.photo` | Hero portrait (put the image in `public/`, e.g. `/profile.jpg`) |
| `profile.resume` | Resume button in the navbar (PDF in `public/`) |
| `profile.email` | Contact form (opens the visitor's email app) + email link |
| `project.image` | Real screenshot instead of the cover art (`public/projects/...`) |
| `project.repo` | "Source" button on the project card |
| `experience[].period` / `location` | Internship dates and location |

## Structure
```
src/
  components/  Navbar, Footer, Reveal, SectionHeader, TechIcon, ProjectCover, ...
  sections/    Hero, About, Skills, Experience, Projects, Achievements, Profiles, Contact
  pages/       Home, NotFound (404)
  hooks/       useActiveSection, useScrolled
  data/        portfolioData.js
  styles/      base.css (tokens, nav, footer), sections.css
```
