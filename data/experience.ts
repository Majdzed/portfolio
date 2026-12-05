export type ExperienceCategory = "oasis-path" | "freelance";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  badge: string;
  category: ExperienceCategory;
  period: string;
  location: string;
  companyUrl?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "oasis-fullstack",
    company: "Oasis Path Inc.",
    role: "Full Stack Developer — Restaurant SaaS (Mariposa)",
    badge: "Full-Stack · Internship",
    category: "oasis-path",
    period: "Apr 2025 – Aug 2025",
    location: "Remote — Canada",
    companyUrl: "https://oasispath.ca/",
    summary:
      "Developed core product features for Mariposa, a private restaurant management SaaS covering order processing, inventory tracking, and staff scheduling.",
    highlights: [
      "Built end-to-end features across order processing, inventory tracking, and staff scheduling using Next.js, NestJS, and PostgreSQL",
      "Resolved 10+ major cross-stack bugs, refined UI interactions, and created new backend API routes",
      "Collaborated inside a 6-person remote team (closely with 2 teammates) on code reviews, sprint planning, and technical documentation",
    ],
    technologies: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "REST APIs"],
  },
  {
    id: "oasis-maintenance",
    company: "Oasis Path Inc.",
    role: "Software Maintenance Team — Production VoIP CMS",
    badge: "Maintenance Team",
    category: "oasis-path",
    period: "Apr 2025 – Aug 2025",
    location: "Remote — Canada",
    companyUrl: "https://oasispath.ca/",
    summary:
      "Worked on the maintenance engineering team for a live production VoIP Content Management System, strengthening reliability and extending core platform capabilities.",
    highlights: [
      "Investigated and fixed production bugs to improve system stability across live VoIP workflows",
      "Shipped new features for user management, role-based access control (RBAC), and billing integration",
      "Contributed to cross-functional code reviews, release quality, and technical documentation",
    ],
    technologies: [
      "TypeScript",
      "RBAC",
      "User Management",
      "Billing Integration",
      "System Stability",
    ],
  },
  {
    id: "workshop-freelance",
    company: "Freelance · Sonacom, Aïn Smara",
    role: "Full Stack Developer — Workshop Management Software",
    badge: "Freelance · Production",
    category: "freelance",
    period: "Jun 2024 – Sep 2024",
    location: "Algeria",
    summary:
      "Designed and built a full-stack workshop management platform from scratch in a team of 3, now used in production by the workshop staff at Sonacom, Aïn Smara.",
    highlights: [
      "Engineered tool inventory, machine repair logs, worker schedules, and service record tracking with React, Node.js, and MongoDB",
      "Gathered client requirements, iterated rapidly on feedback, and delivered the complete solution within a 3-month timeline",
      "Deployed the platform to production for day-to-day workshop operations",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
  },
];
