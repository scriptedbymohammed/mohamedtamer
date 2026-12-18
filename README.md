# Mohamed Tamer — Portfolio

![Preview of the portfolio homepage](docs/portfolio-site-preview.png)

**Live site:** [mohamedtamer-five.vercel.app](https://mohamedtamer-five.vercel.app/)

A responsive personal portfolio introducing Mohamed Tamer, a Computer Science student and full-stack web development trainee. It brings together his background, skills, experience, selected work, and contact information in one place.

The visual design pairs editorial-style typography with a subtle grid, warm accent colors, and light and dark themes. Scroll effects and interactive project cards add movement while keeping the content accessible and respecting reduced-motion preferences.

## What’s inside

- Homepage sections for profile, technologies, engineering practice, experience, and contact
- Project carousel, tag-filterable archive, and individual project detail pages
- Responsive layouts, saved theme preference, and a 3D-style back-to-top button

## Built with

Next.js App Router, React, TypeScript, Tailwind CSS, and custom CSS.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` to build for production, `npm start` to serve the build, or `npm run typecheck` to check TypeScript.

## Add a project

Add a project entry to `lib/projects.ts`. Put its preview image in `public/assets/images/` and reference it as `/assets/images/filename.png`.
