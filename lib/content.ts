// Single source of truth for all portfolio content.
// Edit this file to update the site — no need to touch the components.

export const profile = {
  name: "Kannan A",
  role: "Golang Backend Developer",
  tagline:
    "Backend developer with 4+ years building production-grade Go microservices, REST APIs, and cloud-native systems on AWS.",
  location: "Chennai, Tamil Nadu, India",
  email: "Kannan.a.work@gmail.com",
  phone: "+91 93448 67199",
  links: {
    github: "https://github.com/kannan-a-work",
    linkedin: "https://linkedin.com/in/kannan-a-597386233",
  },
  // Drop a PDF named "Kannan_A_Resume.pdf" into /public to enable the download button.
  resume: "/Kannan_A_Resume.pdf",
};

export const about = [
  "I design, build, and ship production backend systems — with a core strength in Golang microservices, RESTful API development, and cloud-native architecture on AWS.",
  "Over 4+ years I've worked across the full delivery lifecycle: from architecture and development through containerized deployment with Docker and Kubernetes and CI/CD automation. I've delivered scalable services for fintech, HR, and inventory platforms.",
  "I'm comfortable picking up new languages and frameworks and taking features from scratch to production.",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Go (Golang)", "Python", "SQL", "JavaScript / TypeScript", "C#"] },
  { group: "Backend & Frameworks", items: ["Go REST APIs", "Microservices", "Django", "ASP.NET / .NET", "Next.js"] },
  { group: "Databases", items: ["PostgreSQL", "Microsoft SQL Server"] },
  { group: "Cloud (AWS)", items: ["EKS", "ECR", "SQS", "S3", "Bedrock"] },
  { group: "DevOps & CI/CD", items: ["Docker", "Kubernetes", "GitHub Actions", "CI/CD Pipelines"] },
  { group: "Frontend & Mobile", items: ["Angular", "React Native (Expo)"] },
  { group: "Practices", items: ["RESTful API Design", "Containerization", "Agile / Scrum", "SDLC"] },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Menthee Technologies Pvt Ltd",
    location: "Chennai",
    period: "Apr 2022 – Present",
    points: [
      "Designed and developed backend microservices in Go, building RESTful APIs that power web and mobile applications and core banking integrations.",
      "Built and deployed containerized services using Docker and Kubernetes, managing workloads on AWS EKS and images on AWS ECR.",
      "Integrated AWS services — SQS for asynchronous message processing, S3 for object storage, and Bedrock for AI/LLM-powered features.",
      "Implemented CI/CD pipelines with GitHub Actions, automating build, test, and deployment and reducing manual release effort.",
      "Designed and optimized PostgreSQL schemas and queries supporting high-traffic transactional services.",
      "Built mobile banking features in React Native (Expo) backed by Python/Django APIs on top of core banking systems.",
      "Developed web modules with Next.js, integrating the frontend with Go backend services.",
      "Collaborated within a 6-member Agile team — code reviews, sprint planning, and cross-functional delivery.",
    ],
  },
];

export type Project = {
  name: string;
  tag: string;
  description: string;
  stack: string[];
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Talyi",
    tag: "Web Platform",
    description:
      "Primary project — built and contributed to the Talyi platform from scratch to production. Developed backend services and RESTful APIs in Go and frontend modules in Next.js, with PostgreSQL as the primary database.",
    stack: ["Go", "Next.js", "PostgreSQL", "AWS"],
    link: "https://www.talyi.com",
    featured: true,
  },
  {
    name: "TTF",
    tag: "Mobile Banking App",
    description:
      "A mobile banking application built on top of core banking APIs. Implemented client features in React Native (Expo) with Python/Django backend services handling secure transaction flows.",
    stack: ["React Native", "Expo", "Python", "Django"],
    featured: true,
  },
  {
    name: "HRMS",
    tag: "HR Management System",
    description:
      "Backend services and APIs for an HR management platform covering employee records and workflow management.",
    stack: ["Angular", "ASP.NET / .NET", "Microsoft SQL Server"],
  },
  {
    name: "IMS",
    tag: "Inventory Management",
    description:
      "Backend modules and REST APIs for inventory tracking and stock management.",
    stack: ["Angular", "ASP.NET / .NET", "Microsoft SQL Server"],
  },
];

export const education = {
  degree: "B.Sc. Information Technology",
  school: "V.H.N.S.N. College (Autonomous), Virudhunagar, Tamil Nadu",
  year: "2022",
};
