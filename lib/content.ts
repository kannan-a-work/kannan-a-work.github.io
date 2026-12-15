// Single source of truth for all portfolio content.
// Edit this file to update the site — no need to touch the components.

export const profile = {
  name: "Kannan A",
  role: "Software Engineer | Backend & Full Stack",
  tagline:
    "Software Engineer with 4+ years of experience building backend services and full-stack web applications with Go, .NET, and React/Next.js, deployed on AWS with Docker and Kubernetes.",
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
  "I'm a Software Engineer at Menthee Technologies in Chennai, working across backend and full-stack development. My core work is designing Go microservices and RESTful APIs, alongside .NET backend modules and React/Next.js frontends.",
  "Over 4+ years I've worked across the full delivery lifecycle: architecture and development, containerized deployment with Docker and Kubernetes on AWS, and CI/CD automation with GitHub Actions. I've delivered products in fintech, HR management, and inventory management.",
  "I take features from requirements to production, with a focus on software that is maintainable, scalable, and reliable.",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Go (Golang)", "C#", "TypeScript", "JavaScript", "SQL"] },
  { group: "Backend", items: ["Go Microservices", "RESTful APIs", "ASP.NET / .NET", "API Design"] },
  { group: "Frontend", items: ["React", "Next.js"] },
  { group: "Databases", items: ["PostgreSQL", "Microsoft SQL Server"] },
  { group: "Cloud (AWS)", items: ["EKS", "ECR", "SQS", "S3", "Bedrock"] },
  { group: "DevOps & Tools", items: ["Docker", "Kubernetes", "GitHub Actions", "CI/CD Pipelines", "Git"] },
  { group: "Practices", items: ["Microservices Architecture", "Agile / Scrum", "Code Reviews"] },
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
      "Built backend modules and REST APIs in ASP.NET / .NET with Microsoft SQL Server for HR management and inventory management products.",
      "Designed and optimized PostgreSQL schemas and queries supporting high-traffic transactional services.",
      "Built and deployed containerized services using Docker and Kubernetes, managing workloads on AWS EKS and images on AWS ECR.",
      "Integrated AWS services: SQS for asynchronous message processing, S3 for object storage, and Bedrock for AI/LLM-powered features.",
      "Implemented CI/CD pipelines with GitHub Actions, automating build, test, and deployment and reducing manual release effort.",
      "Developed web modules with React and Next.js, integrating the frontend with Go backend services.",
      "Contributed client features to a mobile banking application built on core banking APIs.",
      "Collaborated within a 6-member Agile team through code reviews, sprint planning, and cross-functional delivery.",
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
