// Personal details used across the site. Facts come from Maria's existing resume (Nov 2026).
export const profile = {
  name: "Maria Zha-Zha C Bio",
  shortName: "Maria Zha-Zha C Bio",
  title: "AI-Assisted Full-Stack Web Developer",
  location: "Quezon City, Philippines · Remote (Asia/Manila, UTC+8)",
  email: "zcsmartdigital@gmail.com",
  github: "https://github.com/mariazhazhabio-web",
  linkedin: "https://www.linkedin.com/in/zha-zha-bio-56824a195",
  /** Broader portfolio (video, campaigns, documentation) shared by Maria. */
  creativePortfolio: "https://claude.ai/artifact/5Cd9xBmxrRGJZkEeRV11yF",
  business: { name: "ZC Smart Digital", url: "https://zcsmartdigital.com" },
  resumePdf: "/downloads/maria-bio-resume-web-developer.pdf",
  intro:
    "I build responsive business websites and interactive web apps, from hand-written HTML, CSS and JavaScript to React, Next.js, TypeScript and Supabase. I use AI assistance (Claude) to work fast while keeping quality high: every project is checked on phone, tablet and desktop, reviewed for accessibility and documented.",
  about: [
    "I'm the founder of ZC Smart Digital, where I design and build websites, booking systems and web apps for small businesses. Before moving into web development I spent 18 years in public service as a government professional, preparing and reviewing technical reports, coordinating stakeholders and tracking deliverables. That work taught me to read requirements carefully, document everything and check my work before handing it over.",
    "I develop with AI assistance, and I treat the AI like a fast junior pair-programmer: I plan the architecture, review every change, and only accept code that passes linting, type checks and tests. I can explain how each project works and how I would troubleshoot it.",
    "My background is unusual for a developer: a BS in Chemical Engineering, a BS in Criminology, a Bachelor of Secondary Education and a Master in Management (Public Administration). It gives me an analytical, process-minded way of working that suits business software.",
  ],
  education: [
    "Master in Management, major in Public Administration — Philippine Christian University, 2023",
    "BS Chemical Engineering — Eastern Visayas State University, 2006",
    "BS Criminology — University of La Salette, 2011",
    "Bachelor of Secondary Education (BSEd)",
  ],
  licenses: ["Licensed Professional Teacher", "Registered Chemical Technician", "Registered Criminologist"],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES2023)", "TypeScript (strict)", "React 19", "Next.js 16 (App Router, Server Components)", "Tailwind CSS 4", "Responsive & mobile-first", "Accessibility (WCAG 2.2 AA)"] },
  { group: "Backend & data", items: ["Supabase (PostgreSQL, Auth, Storage, Edge Functions)", "Row Level Security", "SQL migrations", "Server Actions & route handlers", "Zod validation", "REST APIs", "Webhooks (HMAC-signed)", "OAuth / PKCE"] },
  { group: "Quality", items: ["Vitest", "Node test runner", "Playwright end-to-end", "axe accessibility tests", "PGlite database tests", "ESLint", "Code review"] },
  { group: "Delivery", items: ["Git & GitHub", "Branches & pull requests", "Vercel", "Netlify", "Cloudflare Workers & Pages", "Technical documentation", "AI-assisted development (Claude)"] },
];
