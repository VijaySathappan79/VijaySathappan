# Personal Portfolio Website

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React** — configured for Git and one-click deployment on **Vercel**.

## Project Structure

```text
├── public/
│   └── images/          # Place your profile photo & project screenshots here
├── src/
│   ├── app/
│   │   ├── globals.css  # Tailwind CSS & theme variables
│   │   ├── layout.tsx   # Root layout, fonts & SEO metadata
│   │   ├── page.tsx     # Main portfolio page
│   │   ├── robots.ts    # SEO robots.txt
│   │   └── sitemap.ts   # SEO sitemap.xml
│   ├── components/      # Reusable sections (Navbar, Hero, About, Projects, Experience, Contact, Footer)
│   └── data/
│       └── portfolio.ts # Single file to edit all your personal info, skills, projects & experience
├── .env.example         # Environment variable template
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json          # Vercel deployment configuration
```

## Getting Started Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

## Customize Your Content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update your name, role, bio, email, social links, skills, projects, and experience.

## Push to GitHub

```bash
git add .
git commit -m "Initial portfolio setup"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
2. Vercel automatically detects Next.js using `vercel.json`.
3. Optionally add `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** to match your custom/production domain.
4. Click **Deploy**.
