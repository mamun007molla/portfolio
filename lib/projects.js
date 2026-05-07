// ============================================
//  PROJECTS DATA — Single source of truth
//  To add a new project: just append a new object to the array.
//  Required fields: slug, title, summary, tech, links
// ============================================

export const projects = [
  {
    slug: "careai",
    title: "CareAI",
    tagline: "Elderly Health Monitoring Platform",
    summary:
      "A full-stack elderly care platform with multi-module support — Physical Monitoring (fall alerts, medication tracking) and Health Management (medical records, doctor visits, nutrition).",
    description:
      "CareAI is a production-grade elderly monitoring platform designed for patients, families, and doctors. It combines a Next.js frontend with role-based dashboards, a FastAPI backend with JWT authentication, and integrated AI services for fall detection, medication verification, and LLM-powered insights.",
    year: "2024 — Present",
    role: "Full-stack Developer",
    status: "Active Development",
    featured: true,
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Tailwind CSS", "Docker", "Railway", "Groq API"],
    links: {
      live: "https://care-frontend-iota.vercel.app/",
      github: "https://github.com/mamun007molla/care-frontend",
    },
    highlights: [
      "Architected multi-module platform — Physical Monitoring (fall alerts, medication tracking, activity logging) + Health Management (medical records, doctor visits, nutrition tracker)",
      "Designed normalized PostgreSQL schema with multi-doctor-per-patient support, full audit trails, and BYTEA media storage — eliminating external file storage",
      "Built Next.js frontend with role-based dashboards (patient, family, doctor) and FastAPI backend with JWT authentication and REST endpoints",
      "Integrated third-party AI services — fall detection on accelerometer data, AI vision for medication verification, and LLM layer using Groq API",
      "Docker-containerized for consistent deployments; deployed on Railway for production",
    ],
  },
  {
    slug: "bloodcare",
    title: "BloodCare",
    tagline: "Blood Donation Management Platform",
    summary:
      "A full-stack platform connecting blood donors with recipients, featuring real-time donor availability and location-based search by district and blood group.",
    description:
      "BloodCare bridges donors and recipients through a searchable registry with real-time availability and location filtering. Built with React, Node.js/Express, MongoDB, with Firebase Auth and TanStack Query for clean server-state management.",
    year: "2024",
    role: "Full-stack Developer",
    status: "Live",
    featured: true,
    tech: ["React", "Node.js", "Express", "MongoDB", "Firebase Auth", "TanStack Query", "Tailwind CSS", "React Hook Form"],
    links: {
      live: "https://bloodcare-app-64835.web.app/",
      github: "https://github.com/mamun007molla/bloodcare-client",
    },
    highlights: [
      "Real-time donor availability with location-based search filtered by district and blood group",
      "Firebase Authentication with role-based access control (Donor / Admin) and a personal dashboard for donation history and request tracking",
      "RESTful APIs with Express.js, TanStack Query for server state management, and React Hook Form for efficient form handling",
      "Urgent request marking, direct donor contact, and advanced filtering — fully responsive and accessible interface",
    ],
  },
  {
    slug: "task-keeper",
    title: "Task Keeper",
    tagline: "Task Management App",
    summary:
      "A clean, distraction-free task manager with priority sorting, deadlines, and persistent local storage.",
    description:
      "Task Keeper is a focused productivity tool built for users who want simple, fast task tracking without bloat. Features priority levels, due dates, and a minimal interface designed to get out of the way.",
    year: "2024",
    role: "Frontend Developer",
    status: "Live",
    featured: false,
    tech: ["React", "Vite", "Tailwind CSS", "LocalStorage"],
    links: {
      live: "https://task-keeper-rose.vercel.app/",
      github: "https://github.com/mamun007molla/Task-Keeper",
    },
    highlights: [
      "Add, edit, complete, and delete tasks with a single click",
      "Priority levels (low / medium / high) with visual indicators",
      "Due-date tracking with overdue highlighting",
      "Persistent storage via browser LocalStorage — no backend required",
    ],
  },
  {
    slug: "text-generator",
    title: "Text Generator",
    tagline: "Text Generation Tool",
    summary:
      "A flexible utility for generating placeholder, lorem ipsum, and random text content with customizable length and format options.",
    description:
      "Text Generator is a developer-focused utility that produces clean placeholder text for prototypes, mockups, and content testing. Features multiple text styles, length controls, and one-click copy.",
    year: "2024",
    role: "Frontend Developer",
    status: "Live",
    featured: false,
    tech: ["React", "Vite", "Tailwind CSS"],
    links: {
      live: "https://text-generator-three-nu.vercel.app/",
      github: "https://github.com/mamun007molla/Text_Generator",
    },
    highlights: [
      "Multiple text generation modes (paragraphs, sentences, words)",
      "Customizable length controls with live preview",
      "One-click clipboard copy for fast workflow integration",
      "Clean, minimal UI focused on developer ergonomics",
    ],
  },
  {
    slug: "color-generator",
    title: "Color Generator",
    tagline: "Color Palette Generator",
    summary:
      "Generate harmonious color palettes from a base color with shade and tint variations — built for designers and developers.",
    description:
      "Color Generator takes any base hex value and produces a full spectrum of shades and tints, complete with hex codes and one-click copy. Useful for designers building consistent palettes and developers prototyping themes.",
    year: "2024",
    role: "Frontend Developer",
    status: "Live",
    featured: false,
    tech: ["React", "Vite", "values.js", "Tailwind CSS"],
    links: {
      live: "https://color-generator-dusky-ten.vercel.app/",
      github: "https://github.com/mamun007molla/color-generator",
    },
    highlights: [
      "Generate 20+ shades and tints from a single hex input",
      "Click-to-copy hex codes for fast palette adoption",
      "Visual preview with weight indicators for each variation",
      "Powered by values.js for accurate color-space transformations",
    ],
  },
  {
    slug: "toytopia",
    title: "Toytopia",
    tagline: "Toy E-commerce Platform",
    summary:
      "A full-stack toy marketplace with product browsing, search, cart, and authenticated user-driven listings.",
    description:
      "Toytopia is a niche e-commerce platform where users can browse, list, and purchase toys. Built with a React frontend and a Node/Express backend, with Firebase Authentication for secure access.",
    year: "2024",
    role: "Full-stack Developer",
    status: "Live",
    featured: false,
    tech: ["React", "Node.js", "Express", "MongoDB", "Firebase Auth"],
    links: {
      live: "#",
      github: "https://github.com/mamun007molla/toytopia",
    },
    highlights: [
      "Product browsing with category filtering and keyword search",
      "Authenticated user dashboards for managing personal listings",
      "Add, edit, and delete products with image upload support",
      "JWT-protected API routes for secure CRUD operations",
    ],
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
