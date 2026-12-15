// Single source of truth for all portfolio content.
// Edit this file to update the site — the components only read from it.

export const SITE_URL = "https://kannan-a-work.github.io";

export const profile = {
  name: "Kannan A",
  initials: "KA",
  role: "Software Engineer",
  title: "Software Engineer | Backend & Full Stack Development",
  intro: "I build reliable backend systems and scalable web applications.",
  summary:
    "Software Engineer with experience building backend services and full-stack web applications using Go, .NET, and React, with cloud and containerization technologies including AWS, Docker, and Kubernetes.",
  // Words in the summary that get visual emphasis.
  highlights: ["Go", ".NET", "React", "AWS", "Docker", "Kubernetes"],
  availability: "Open to Software Engineer roles",
  location: "Chennai, Tamil Nadu, India",
  email: "Kannan.a.work@gmail.com",
  phone: "+91 93448 67199",
  links: {
    github: "https://github.com/kannan-a-work",
    linkedin: "https://linkedin.com/in/kannan-a-597386233",
  },
  resume: "/Kannan_A_Resume.pdf",
  resumeFileName: "Kannan_A_Software_Engineer_Resume.pdf",
};

// Professional since April 2022 (verified against the resume).
export const stats = [
  { value: "4+", label: "Years of professional experience" },
  { value: "4", label: "Products contributed to" },
  { value: "3", label: "Domains: fintech, HR, inventory" },
];

export const about = [
  "I'm a Software Engineer at Menthee Technologies in Chennai, working across backend and full-stack development. Most of my work is designing Go microservices and RESTful APIs, alongside .NET backend modules and React frontends.",
  "Since 2022 I've worked across the full delivery lifecycle: API design and implementation, database schema design, containerized deployment with Docker and Kubernetes on AWS, and automated CI/CD. I've delivered products for fintech, HR management, and inventory management.",
  "I take features from requirements to production support, and I care about software that stays maintainable, scalable, and reliable after it ships.",
];

export type FocusArea = { icon: "server" | "layout" | "cloud" | "database"; title: string; text: string };

export const focusAreas: FocusArea[] = [
  {
    icon: "server",
    title: "Backend engineering",
    text: "Go microservices and REST APIs for web, mobile, and core banking integrations, plus .NET backend modules.",
  },
  {
    icon: "layout",
    title: "Full-stack delivery",
    text: "React interfaces wired directly to Go backend APIs, shipped as complete features.",
  },
  {
    icon: "cloud",
    title: "Cloud & deployment",
    text: "Docker containers on Kubernetes (AWS EKS), images in ECR, SQS and S3 integrations, automated CI/CD.",
  },
  {
    icon: "database",
    title: "Data & performance",
    text: "PostgreSQL schema design and query optimization, and Microsoft SQL Server for .NET products.",
  },
];

export type Skill = { name: string; icon: string };
export type SkillGroup = { group: string; blurb: string; items: Skill[]; span: string };

export const skills: SkillGroup[] = [
  {
    group: "Backend",
    blurb: "Services and APIs",
    span: "lg:col-span-7",
    items: [
      { name: "Go (Golang)", icon: "go" },
      { name: ".NET", icon: "dotnet" },
      { name: "REST APIs", icon: "rest" },
    ],
  },
  {
    group: "Frontend",
    blurb: "User interfaces",
    span: "lg:col-span-5",
    items: [{ name: "React", icon: "react" }],
  },
  {
    group: "Databases",
    blurb: "Storage and queries",
    span: "lg:col-span-5",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Microsoft SQL Server", icon: "sqlserver" },
    ],
  },
  {
    group: "Cloud & DevOps",
    blurb: "Build, ship, run",
    span: "lg:col-span-7",
    items: [
      { name: "AWS", icon: "aws" },
      { name: "Docker", icon: "docker" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "Git", icon: "git" },
    ],
  },
];

export type ExperienceGroup = { title: string; points: string[] };
export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  start: string; // ISO month, used for the duration label
  current: boolean;
  summary: string;
  tech: string[];
  groups: ExperienceGroup[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Menthee Technologies Pvt Ltd",
    location: "Chennai, India",
    period: "Apr 2022 – Present",
    start: "2022-04",
    current: true,
    summary:
      "Backend and full-stack development for fintech, HR management, and inventory management products, within a 6-member Agile team.",
    tech: ["Go", ".NET", "React", "PostgreSQL", "SQL Server", "Docker", "Kubernetes", "AWS", "Git"],
    groups: [
      {
        title: "Backend & API development",
        points: [
          "Designed and developed backend microservices in Go, building RESTful APIs that power web and mobile applications and core banking integrations.",
          "Developed Go services for data processing, third-party API integrations, and internal workflow automation, using goroutines and channels for concurrent workloads.",
          "Built backend modules and REST APIs in .NET with Microsoft SQL Server for HR management and inventory management products.",
        ],
      },
      {
        title: "Database development",
        points: [
          "Designed and optimized PostgreSQL schemas and queries supporting high-traffic transactional services.",
          "Optimized Microsoft SQL Server and PostgreSQL queries to reduce database load on core endpoints.",
        ],
      },
      {
        title: "Frontend development",
        points: [
          "Developed web modules with React, integrating the frontend with Go backend services.",
          "Contributed client features to a mobile banking application built on core banking APIs.",
        ],
      },
      {
        title: "Cloud, DevOps & deployment",
        points: [
          "Built and deployed containerized services using Docker and Kubernetes, managing workloads on AWS EKS and images on AWS ECR.",
          "Integrated AWS services, including SQS for asynchronous message processing and S3 for object storage.",
          "Implemented automated CI/CD pipelines for build, test, and deployment, reducing manual release effort.",
        ],
      },
      {
        title: "Ownership & collaboration",
        points: [
          "Delivered features end to end, from requirements and API design through deployment and production support.",
          "Collaborated within a 6-member Agile team through code reviews, sprint planning, and cross-functional delivery.",
        ],
      },
    ],
  },
];

export type Project = {
  name: string;
  tag: string;
  description: string;
  stack: string[];
  link?: { href: string; label: string };
  // Visual identity for the card artwork (no screenshots are available).
  art: { from: string; to: string; glyph: string };
};

export const projects: Project[] = [
  {
    name: "Talyi",
    tag: "Web Platform",
    description:
      "Primary project. Built and contributed to the Talyi platform from initial development to production: backend services and RESTful APIs in Go, frontend modules in React, with PostgreSQL as the primary database.",
    stack: ["Go", "React", "PostgreSQL", "AWS"],
    link: { href: "https://www.talyi.com", label: "Visit live site" },
    art: { from: "#0f766e", to: "#1d4ed8", glyph: "server" },
  },
  {
    name: "TTF",
    tag: "Mobile Banking",
    description:
      "A mobile banking application built on top of core banking APIs. Implemented client features integrated with backend services handling secure transaction flows.",
    stack: ["REST APIs"],
    art: { from: "#155e75", to: "#0f766e", glyph: "shield" },
  },
  {
    name: "HRMS",
    tag: "HR Management System",
    description:
      "Backend services and REST APIs for an HR management platform covering employee records and workflow management.",
    stack: [".NET", "SQL Server"],
    art: { from: "#1e3a8a", to: "#0e7490", glyph: "users" },
  },
  {
    name: "IMS",
    tag: "Inventory Management",
    description:
      "Backend modules and REST APIs for inventory tracking and stock management.",
    stack: [".NET", "SQL Server"],
    art: { from: "#134e4a", to: "#1e40af", glyph: "box" },
  },
];

export const education = {
  degree: "B.Sc. Information Technology",
  school: "V.H.N.S.N. College (Autonomous), Virudhunagar",
  year: "2022",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
