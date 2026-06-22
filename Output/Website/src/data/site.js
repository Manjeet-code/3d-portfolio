// ─────────────────────────────────────────────────────────────
// SITE CONTENT — edit everything in this file to make it yours.
// No need to touch component code to update copy, links, or projects.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Manjeet",
  role: "Full-Stack Engineer // Digital Architect",
  tagline: "I build interfaces for systems that don't exist yet.",
  location: "Remote — Sol System",
  
  // 1. Agar aapne file public/resume.pdf rakhi hai, toh ye link bilkul sahi hai aur kaam karega:
  resumeUrl: "/resume.pdf", 
  
  // 2. Apni photo ka path yahaan naye field mein add karein:
  avatarUrl: "/manjeet.jpg", 

  email: "hello@novareyes.dev",
  socials: [
    { label: "GitHub", url: "https://github.com/Manjeet-code" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-handle" },
    { label: "YouTube", url: "https://youtube.com/@theUnfilteredManjeet" },
    { label: "X", url: "https://x.com/your-handle" },
  ],
};

export const bio = {
  callsign: "DOSSIER // NV-04",
  summary:
    "Eight years building production web systems — from real-time dashboards to 3D product configurators. I care about the 200ms between a click and a response, and about interfaces that feel inevitable rather than designed.",
  status: [
    { label: "Open to", value: "Senior / Staff Frontend, Creative Engineering" },
    { label: "Stack", value: "React, TypeScript, Three.js, Node" },
    { label: "Based in", value: "Remote-first, GMT-5" },
  ],
};

export const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "Three.js / WebGL", level: 85 },
  { name: "TypeScript", level: 90 },
  { name: "Node / APIs", level: 82 },
  { name: "Motion & Animation", level: 88 },
  { name: "Systems Design", level: 78 },
];

export const timeline = [
  { year: "2019", label: "Started as a front-end engineer, fintech dashboards" },
  { year: "2021", label: "Led the rebuild of a 3D product configurator" },
  { year: "2023", label: "Staff engineer — design systems & platform" },
  { year: "2026", label: "Independent — building interfaces that feel alive" },
];

export const projects = [
  {
    id: "p1",
    title: "🎯 PlacementPrep — AI Mock Interview Platform",
    category: "Web App + AI",
    description:
      "A real-time satellite telemetry dashboard with sub-second data viz for a 40-person ops team.",
    tags: ["React", "WebSockets", "D3.js"],
    video:"/videos/6.mp4",
    image: null,
    liveUrl: "https://placement-prep-blond.vercel.app/",
    codeUrl: "https://github.com/Manjeet-code/placement-prep",
    featured: false,
  },
  {
    id: "p2",
    title: "🩺 Clinix AI",
    category:"Web App + AI",
    description:
      "AI-Powered Healthcare Assistant Web App",
    tags: ["Three.js", "R3F", "GLSL"],
    video: "/videos/6.mp4",
    image: null,
    liveUrl: "https://clinix-ai-chi.vercel.app/",
    codeUrl: "https://github.com/Manjeet-code/clinix-ai",
    featured: false,
  },
  {
    id: "p3",
    title: "🌾 Krishi Mitra AI",
    category: "Web App + AI",
    description:
      "A calmer alternative to chat — async updates with built-in focus hours and digesting.",
    tags: ["Next.js", "Postgres", "Node"],
    video: "/videos/5.mp4",
    image: null,
    liveUrl: "https://krishi-mitra-ai-ten.vercel.app/",
    codeUrl: "https://github.com/Manjeet-code/krishi-mitra-ai",
    featured: false,
  },
  {
    id: "p4",
    title: "ATLAS — Generative Map Engine",
    category: "AI / Tooling",
    description:
      "Procedural world-map generator used by indie studios for rapid level prototyping.",
    tags: ["Python", "WebGL", "Procgen"],
    video: null,
    image: null,
    liveUrl: "#",
    codeUrl: "#",
    featured: false,
  },
];

export const categories = ["All", "Web App + AI", "3D / WebGL", "AI / Tooling"];

// Background/ambient video sources — drop your four source files into
// /public/videos/ named 1.mp4, 2.mp4, 3.mp4, 4.mp4.
export const videos = {
  hero: "/videos/1.mp4",
  about: "/videos/2.mp4",
  projectsFeatured: "/videos/3.mp4",
  contact: "/videos/4.mp4",
};