# Muhammad Ehtisham — Portfolio

Animated personal portfolio built with Next.js 15, Tailwind CSS v4, GSAP (ScrollTrigger) and Lenis.

## Edit your content
All text lives in `src/data/profile.ts` (experience, projects, skills, links). Add your GitHub URL there,
and add store links to a project with `link: { label: "App Store", href: "https://..." }`.
Replace `public/resume.pdf` to update the downloadable resume.

## Run locally
```bash
npm install
npm run dev
```

## Deploy (Vercel)
```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```
Or push this repo to GitHub and import it at vercel.com/new.
