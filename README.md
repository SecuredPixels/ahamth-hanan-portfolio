# Ahamth Hanan — Portfolio Website

A premium, responsive personal portfolio website for **Ahamth Hanan**, a Graphic Designer specializing in brand identity, visual branding, logo design, typography and UI/UX design.

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide React**, and deployable to **GitHub Pages** via GitHub Actions.

---

## ✨ Features

- Premium dark theme with electric purple & blue accents
- Smooth scroll navigation with active-section highlighting
- Fully responsive (mobile / tablet / desktop)
- Scroll-reveal animations (Framer Motion)
- Categorized skills explorer
- Vertical experience timeline
- Filterable project showcase
- Education & certifications grid
- Contact form with client-side validation
- Downloadable PDF resume (real CV)
- GitHub & LinkedIn integration
- GitHub Actions deployment to GitHub Pages

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |

---

## 📂 Project Structure

```
├── public/
│   ├── resume.pdf              # Downloadable CV
│   ├── favicon.svg
│   └── images/                 # Project visuals
├── src/
│   ├── components/             # UI sections (Navbar, Hero, About, ...)
│   ├── data/
│   │   └── portfolio.ts        # All content (single source of truth)
│   ├── hooks/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/workflows/deploy.yml
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

> **Edit content easily:** All personal info, skills, experience, projects and education live in [`src/data/portfolio.ts`](src/data/portfolio.ts). Update that file to change the site content — no component changes needed.

---

## 🚀 Local Development

```bash
npm install
npm run dev        # start dev server
npm run build      # production build
npm run preview    # preview production build
```

---

## 📦 Deploy to GitHub Pages

### 1. Create a GitHub repository

1. Go to [github.com/new](https://github.com/new).
2. Name the repository (e.g. `ahamth-hanan-portfolio`).
3. Keep it **Public** and click **Create repository**.

### 2. Set the base path

The Vite `base` path must match your repository name. Open [`vite.config.ts`](vite.config.ts) and update:

```ts
const REPO_NAME = 'your-repo-name'   // ← change to your GitHub repo name
```

> If you use a custom domain, you can set `base: '/'` instead.

### 3. Push the code

Run these commands from the project folder:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 4. Enable GitHub Pages

1. Go to your repository → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` will build and deploy automatically on every push to `main`.

Your site will be live at:

```
https://YOUR_USERNAME.github.io/YOUR_REPO/
```

---

## ✅ Verification Checklist

- [ ] `npm run build` succeeds without errors
- [ ] All sections render and navigate correctly
- [ ] Responsive at mobile, tablet and desktop widths
- [ ] Resume PDF downloads
- [ ] Contact form validates inputs
- [ ] GitHub Pages deploys automatically

---

## 📄 License

This project is for personal portfolio use. All CV content belongs to Ahamth Hanan.

---

Made with ❤️ using React, Vite & Tailwind CSS.
