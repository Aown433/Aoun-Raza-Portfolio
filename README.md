# Aoun Raza — Data Analyst Portfolio

A modern, premium, fully responsive Data Analyst portfolio built with **React
18 + Vite**, **Tailwind CSS**, **Framer Motion**, and **React Icons**.

## Features

- Dark / light mode with persisted preference
- Glassmorphism cards, animated gradient blobs, dashboard-style hero visual
- Typing effect, animated counters, scroll-reveal animations
- Filterable project grid (All / Power BI / SQL / Python / Excel)
- Sections: Hero, About, Skills, Projects, Certifications, Learning Journey
  timeline, GitHub Stats, Services, Testimonials, Contact form, Footer
- SEO meta tags (Open Graph + Twitter cards) in `index.html`
- Clean, componentized, reusable code — easy to extend

## Getting Started

```bash
npm install
npm run dev       # start local dev server at http://localhost:5173
npm run build     # production build into /dist
npm run preview   # preview the production build
```

## Folder Structure

```
portfolio/
├── index.html                  # HTML shell + SEO meta tags + fonts
├── tailwind.config.js          # Custom blue/purple palette, animations
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Assembles all sections
│   ├── index.css               # Tailwind + reusable utility classes
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark/light mode provider
│   ├── hooks/
│   │   └── useTypingEffect.js  # Typewriter effect hook
│   ├── data/                   # All editable content lives here
│   │   ├── skills.js
│   │   ├── projects.js
│   │   └── content.js          # certifications, timeline, services, testimonials
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── ProjectCard.jsx
│       ├── Certifications.jsx
│       ├── Timeline.jsx
│       ├── GithubStats.jsx
│       ├── Services.jsx
│       ├── Testimonials.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       └── AnimatedCounter.jsx
```

## Things to Personalize Before Deploying

1. **Resume**: `public/resume.pdf` already ships with a one-page resume generated
   from the same placeholder content as the site (name, skills, projects,
   certifications). Replace it with your real, up-to-date resume before publishing.
2. **GitHub username**: update `GITHUB_USERNAME` in `src/components/GithubStats.jsx`
   to enable live GitHub stats cards.
3. **Contact info & socials**: update `CONTACT_INFO` in `src/components/Contact.jsx`
   and the links in `src/components/Footer.jsx` and `Navbar.jsx`.
4. **Contact form (EmailJS)**: the form is wired to
   [EmailJS](https://www.emailjs.com) (free tier, no backend needed) and works in
   "demo mode" out of the box. To send real emails:
   - Copy `.env.example` to `.env`
   - Create an EmailJS account, an Email Service, and an Email Template with
     `{{from_name}}`, `{{from_email}}`, `{{message}}` variables
   - Fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and
     `VITE_EMAILJS_PUBLIC_KEY` in `.env`
   - Full step-by-step notes are in the comment block at the top of
     `src/components/Contact.jsx`
5. **Project images/links**: edit `src/data/projects.js` — replace the Unsplash
   placeholder images with real dashboard screenshots and add your GitHub/live demo links.
6. **Testimonials**: replace placeholders in `src/data/content.js` with real client quotes.
7. **Open Graph image**: `public/og-cover.png` (1200×630) is already included for
   social link previews — swap it out if you'd like a custom design.

## Deploying

This is a standard Vite app — deploy the `dist/` folder (after `npm run build`) to
**Vercel**, **Netlify**, **GitHub Pages**, or any static host.

- **Vercel**: `npx vercel`
- **Netlify**: drag-and-drop the `dist` folder, or connect the repo (build command:
  `npm run build`, publish directory: `dist`)
