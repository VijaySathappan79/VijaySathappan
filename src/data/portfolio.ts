export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export const siteConfig = {
  name: "Vijay Sathappan",
  role: "Full-Stack Developer & Designer",
  location: "India",
  bio: "I build fast, accessible, and thoughtfully designed web applications with modern technologies.",
  about:
    "Update this paragraph in src/data/portfolio.ts with your story, background, and what drives your work. Everything on this site is driven from that single file so customization is quick and clean.",
  email: "hello@example.com",
  availability: "Available for new opportunities",
  socials: {
    github: "https://github.com/VijaySathappan79",
    linkedin: "https://linkedin.com/in/your-username",
    twitter: "https://x.com/your-username",
  },
};

export const skills: string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Git & GitHub",
  "Vercel",
];

export const projects: Project[] = [
  {
    title: "Project One",
    description:
      "Replace this with a short description of your project, the problem it solves, and the impact it made.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/project-one",
  },
  {
    title: "Project Two",
    description:
      "A second featured project card. Add or remove items directly inside the projects array in src/data/portfolio.ts.",
    tags: ["React", "Node.js", "PostgreSQL"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/project-two",
  },
  {
    title: "Project Three",
    description:
      "Highlight an open-source tool, design system, or full-stack app you are proud of.",
    tags: ["TypeScript", "REST API", "Vercel"],
    repoUrl: "https://github.com/your-username/project-three",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Software Developer",
    company: "Company Name",
    period: "2024 — Present",
    summary:
      "Summarize your key responsibilities, tech stack, and measurable achievements here.",
  },
  {
    role: "Frontend Developer",
    company: "Previous Company",
    period: "2022 — 2024",
    summary:
      "Built responsive interfaces, improved performance, and collaborated with cross-functional teams.",
  },
];
