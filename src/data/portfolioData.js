import { Github, Linkedin, Mail } from "lucide-react";
import dharmaImage from "@/assets/Dharma.png";

export const portfolioData = {
  hero: {
    name: "DHARMARAJA",
    title: "MULTIPLATFORM ENGINEER",
    description: "Multiplatform engineer focused on performance, DX, and delightful UI. I ship mobile, web, desktop, and backend systems with clean architecture.",
    image: dharmaImage,
    bio: "I love turning complex requirements into elegant, performant apps. Strong believer in typed APIs, design systems, and automated QA.",
    techStack: ["Flutter", "KMP", "React", "FastAPI", "Firebase"],
  },
  
  about: {
    title: "SYSTEM SPECIFICATIONS",
    description: "From Kotlin Multiplatform and Flutter to React and FastAPI, I design clean architecture and robust delivery pipelines so features ship fast and safely.",
    features: {
      precision: "Clean architecture, state management, testability, and performance budgets.",
      efficiency: "CI/CD, codegen, conventions, and dev‑ex optimizations that scale teams.",
      excellence: "Shipped apps with thousands of users, strong reliability, and crisp UX.",
    },
  },
  
  socials: [
    { label: "GitHub", icon: Github, href: "https://github.com/yourname" },
    { label: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/in/yourname" },
    { label: "Email", icon: Mail, href: "mailto:dharmaraja@example.com" },
  ],
  
  tech: [
    { name: "Flutter", tag: "Mobile & Web", hint: "Dart, Riverpod/BLoC, CI/CD" },
    { name: "Kotlin Multiplatform", tag: "Android • iOS • Desktop • Web", hint: "Compose Multiplatform" },
    { name: "React.js", tag: "Frontend", hint: "Vite/Next.js, Hooks, RTK" },
    { name: "FastAPI", tag: "Backend", hint: "Async, JWT, SQL/NoSQL" },
    { name: "Firebase", tag: "Infra", hint: "Auth, Firestore, Hosting" },
    { name: "CI/CD", tag: "DevOps", hint: "GitHub Actions, Fastlane" },
  ],
  
  projects: [
    {
      title: "Cross‑Platform Mastery",
      spotlight: true,
      description: "A unified app suite built with Kotlin Multiplatform (shared domain+data), Compose Multiplatform UI, Flutter companion app, and a FastAPI backend. Single source of truth, multi‑device delivery.",
      tech: ["KMP", "Compose", "Flutter", "FastAPI", "Postgres", "Docker"],
      image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1400&auto=format&fit=crop",
      live: "#",
      code: "#",
    },
    {
      title: "Realtime POS Dashboard",
      description: "Tablet‑first POS with offline sync, role‑based access, and live analytics.",
      tech: ["Flutter", "Riverpod", "Firebase"],
      image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1400&auto=format&fit=crop",
      live: "#",
      code: "#",
    },
    {
      title: "AI Knowledge Portal",
      description: "React + FastAPI platform for embeddings search, docs Q&A, and team notes.",
      tech: ["React", "FastAPI", "OpenAI", "Docker"],
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop",
      live: "#",
      code: "#",
    },
    {
      title: "Fitness Tracker",
      description: "KMP shared business logic with native Android/iOS UIs, health APIs, charts.",
      tech: ["KMP", "Android", "SwiftUI", "Ktor"],
      image: "https://images.unsplash.com/photo-1546484959-f9a53db89f9e?q=80&w=1400&auto=format&fit=crop",
      live: "#",
      code: "#",
    },
    {
      title: "Commerce Web App",
      description: "React storefront with SSR, edge caching, and checkout integration.",
      tech: ["React", "Next.js", "Stripe"],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop",
      live: "#",
      code: "#",
    },
    {
      title: "Team Retro Board",
      description: "Realtime retro board using Flutter Web + Firebase with presence and votes.",
      tech: ["Flutter", "Firebase", "Web"],
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop",
      live: "#",
      code: "#",
    },
  ],
  
  experience: [
    {
      role: "Freelance Multiplatform Engineer",
      org: "Independent",
      period: "2023 — Present",
      bullets: [
        "Delivered cross‑platform apps using KMP + Flutter",
        "Built FastAPI backends with JWT + CI/CD",
        "Scaled frontends with React and SSR",
      ],
    },
    {
      role: "Mobile Developer",
      org: "Tech Studio",
      period: "2021 — 2023",
      bullets: [
        "Architected modular Flutter apps (BLoC/Riverpod)",
        "Implemented analytics, A/B tests, and feature flags",
        "Optimized build pipelines and release automation",
      ],
    },
  ],
};

