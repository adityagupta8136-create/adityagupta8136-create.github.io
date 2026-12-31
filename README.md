# Minimalist Student Portfolio

A clean, white-background, Swiss/editorial-inspired student portfolio website built with pure **HTML, CSS, and vanilla JavaScript** — zero build step required and ready to host on **GitHub Pages**.

## Features

- **Pure white minimalist UI/UX** with generous whitespace, subtle hairline borders, and crisp typography (`Inter` + `JetBrains Mono`)
- **Single-file customization** via [`js/data.js`](./js/data.js)
- **Filterable Projects grid** (`All`, `Web`, `AI / ML`, `Systems`) with custom inline SVG previews
- **Interactive Case Study modal** (Overview, Problem, Approach, Outcomes, Tech Stack, Code & Demo links)
- **Clean Skills matrix** grouped by discipline (no fake percentage bars)
- **Education timeline** with GPA, highlights, coursework tags, and achievements
- **One-click Copy Email** button with toast feedback
- **Accessible & responsive** (skip link, keyboard navigation, reduced-motion support, print styles, mobile drawer)
- **GitHub Pages ready** with relative paths, `.nojekyll`, and a preconfigured GitHub Actions workflow

## Structure

```text
student-portfolio/
├── index.html                  # Semantic page layout
├── css/styles.css              # Design system & responsive styles
├── js/data.js                  # All editable student content (edit this!)
├── js/main.js                  # Rendering, filters, modal & interactions
├── assets/
│   ├── favicon.svg             # Minimal monogram favicon
│   ├── avatar-placeholder.svg  # Replace with your real photo
│   └── resume.html             # Printable resume auto-synced with js/data.js
├── .github/workflows/deploy.yml# Automated GitHub Pages deployment
├── .nojekyll                   # Bypass Jekyll on GitHub Pages
└── robots.txt
```

## Quick Customization (2 Minutes)

1. Open **`js/data.js`** and update:
   - `profile`: your name, monogram, headline, intro, location, email, resume link, and GitHub/LinkedIn URLs
   - `stats`: your GPA, project count, and graduation year
   - `projects`: your real projects, summaries, tech stacks, links, and case study details
   - `skills`: your languages, frameworks, tools, and coursework foundations
   - `education` & `achievements`: your university, school, honors, and clubs
2. Add your photo to `assets/profile.jpg` and set `avatarUrl: "./assets/profile.jpg"` in `js/data.js`.
3. The **Resume** link opens `assets/resume.html` (auto-generated from `js/data.js` with a **Print / Save as PDF** button). To link your own PDF instead, save it to `assets/resume.pdf` and update `resumeUrl` in `js/data.js`.
4. Optionally update the `<title>` and `<meta>` tags in `index.html`.

## Preview Locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Host on GitHub Pages (Free)

### Option A — Personal site (`https://<username>.github.io/`)
1. Create a public GitHub repository named **`<username>.github.io`**.
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial student portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
3. In your repo on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions** (uses `.github/workflows/deploy.yml` automatically).
5. Wait ~1 minute — your portfolio will be live at `https://<username>.github.io/`!

### Option B — Project site (`https://<username>.github.io/<repo-name>/`)
Same exact steps with any repository name (e.g., `portfolio`). Because all links and assets use relative paths (`./`), everything works cleanly under a subpath too.
