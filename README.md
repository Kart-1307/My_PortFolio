# Karthikeyan S — Portfolio & Interactive Resume

Multi-page personal portfolio and 1-page printable ATS resume built with **React 19**, **TypeScript**, **React Router**, **Vite**, and **Tailwind CSS v4**.

## Pages
- `/` — Overview, bio, profile card, and section directory
- `/experience` — Internships at iKomet Technology Solutions and Sri Sairam Techno Incubator Foundation
- `/projects` — 11 personal and hackathon projects from `github.com/Kart-1307` with category filters, live demos, and case-study modals
- `/skills` — 6 technical skill categories (Languages, Frontend, Backend, Cloud & Databases, AI & ML, Core Concepts & Tools)
- `/education` — Academic background and 10 verified certifications
- `/contact` — Direct email, GitHub, and LinkedIn links
- `/resume` — 1-page printable ATS resume with `Print / Save PDF`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Push to GitHub

```bash
git add .
git commit -m "Update portfolio with latest resume"
git remote add origin https://github.com/Kart-1307/<repo-name>.git
git push -u origin main
```

## Deployment
- **Vercel**: Import the GitHub repository directly (`vercel.json` is preconfigured with SPA rewrites).
- **Netlify**: Build command `npm run build`, publish directory `dist` (`public/_redirects` is preconfigured for SPA routing).
