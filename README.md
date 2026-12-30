# Yaswanth.dev — Portfolio

A responsive React + Vite portfolio for Balineni Yaswanth.

## Included
- Premium dark UI with purple/blue accents
- Responsive navigation and project filters
- About, skills, internship, projects, research, certifications, coding profiles and contact sections
- User-provided profile photo and resume in `public/assets`
- Email and phone contact links
- Reduced-motion accessibility support

## Run locally
Requires a current Node.js LTS release.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`

## Before publishing
- Review the resume PDF and confirm that its details are current.
- Confirm all project repository descriptions and certification details.
- The contact section uses `mailto:` and `tel:` links; it does not store form submissions.
- The portfolio shows 125 LeetCode problems as a manually supplied statistic, not a live API value.
