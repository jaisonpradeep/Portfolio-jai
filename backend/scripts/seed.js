require('dotenv').config();
const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const Project = require('../models/Project');

const skillsData = [
  { name: "HTML", pct: 92, color: "#E34F26" },
  { name: "CSS", pct: 88, color: "#1572B6" },
  { name: "JavaScript", pct: 85, color: "#F7DF1E" },
  { name: "React", pct: 82, color: "#61DAFB" },
  { name: "Node.js", pct: 78, color: "#339933" },
  { name: "Express", pct: 76, color: "#818CF8" },
  { name: "MongoDB", pct: 75, color: "#47A248" },
  { name: "MySQL", pct: 72, color: "#4479A1" },
  { name: "Python", pct: 80, color: "#3776AB" },
  { name: "Power BI", pct: 74, color: "#F2C811" },
  { name: "Tableau", pct: 70, color: "#E97627" },
  { name: "Git", pct: 85, color: "#F05032" },
  { name: "AWS", pct: 60, color: "#FF9900" }
];

const projectsData = [
  {
    title: "MERN E-Commerce",
    tag: "Full Stack",
    desc: "A complete e-commerce platform with product management, cart, auth, payments integration, and admin dashboard built on MERN stack.",
    tech: ["React", "Node.js", "MongoDB", "Express", "JWT", "Stripe"],
    color: "#4F46E5",
    image: "/projects/mern_ecommerce.png",
    demoUrl: "https://ecommerce.jaisonthomas.com",
    githubUrl: "https://github.com/jaisonpradeep/mern-ecommerce",
    detailedDesc: "A state-of-the-art MERN (MongoDB, Express, React, Node.js) E-Commerce platform built to deliver an exceptionally smooth, modern shopping experience. The frontend features a sleek glassmorphic interface, dynamic product filters, and real-time shopping cart synchronization. The backend implements secure JWT authentication, password hashing, and role-based access control (RBAC) to protect administration routes. Stripe is fully integrated to handle processing transactions securely, including webhook listening to verify payments. The admin dashboard offers intensive product inventory management, order status tracking, and sales analytics visualization."
  },
  {
    title: "AI Resume Builder",
    tag: "AI Powered",
    desc: "Intelligent resume generator using OpenAI API. Analyzes job descriptions and tailors resume content with live preview and PDF export.",
    tech: ["React", "Python", "OpenAI", "FastAPI", "PDF.js"],
    color: "#7C3AED",
    image: "/projects/ai_resume_builder.png",
    demoUrl: "https://resume.jaisonthomas.com",
    githubUrl: "https://github.com/jaisonpradeep/ai-resume-builder",
    detailedDesc: "An AI-powered web application that revolutionizes resume writing. Users input their professional history and paste target job descriptions, and the system leverages OpenAI's GPT-4 API to dynamically tailor bullet points, extract key skills, and generate optimized professional summaries. Built with a React frontend and FastAPI backend, it provides a real-time side-by-side rendering preview of the LaTeX-inspired resume template. It features automatic PDF exportation using PDF.js/html2pdf and allows users to export clean, ATS-friendly resume formats instantly."
  },
  {
    title: "Portfolio Website",
    tag: "Design + Dev",
    desc: "An immersive, cinematic personal portfolio featuring advanced animations, cursor effects, 3D interactions and cinematic scroll reveals.",
    tech: ["HTML", "CSS", "GSAP", "Vanilla JS", "ScrollTrigger"],
    color: "#818CF8",
    image: "/projects/portfolio_website.png",
    demoUrl: "https://jaisonthomas.com",
    githubUrl: "https://github.com/jaisonpradeep/portfolio-website",
    detailedDesc: "A cinematic, immersive developer portfolio designed to make a stellar first impression. Utilizing standard CSS variables, modern glassmorphic overlays, and GSAP/ScrollTrigger for advanced orchestrations, it offers smooth physics-based cursor interactions, magnetic buttons, and animated SVG wave separators. Under the hood, the frontend hooks up to an Express/MongoDB backend to display dynamic projects and skills, while nodemailer manages an active, SMTP-backed contact form. It includes high-performance particle canvas backgrounds and micro-interaction-driven styling to create an interactive experience."
  },
  {
    title: "Power BI Dashboard",
    tag: "Data Viz",
    desc: "Interactive business intelligence dashboard with real-time KPIs, drill-through analytics, and executive-level reporting automation.",
    tech: ["Power BI", "DAX", "SQL", "Python", "Azure"],
    color: "#6366F1",
    image: "/projects/power_bi_dashboard.png",
    demoUrl: "https://dashboards.jaisonthomas.com/powerbi",
    githubUrl: "https://github.com/jaisonpradeep/power-bi-sales-dashboard",
    detailedDesc: "A highly interactive, enterprise-grade business intelligence dashboard developed to visualize complex corporate sales and finance datasets. Built using Microsoft Power BI, DAX queries, and SQL database backends, it automates daily data ingestion via Azure pipelines. The dashboard features high-impact KPI cards, interactive cross-filtering, multi-level drill-through analytics, and dynamic forecasting models. It simplifies C-suite decision-making by consolidating fragmented operations reports into a single, automated, and unified point of truth."
  }
];

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connection established for seeding.');

    // Clear existing collections
    await Skill.deleteMany();
    console.log('Skills cleared.');
    await Project.deleteMany();
    console.log('Projects cleared.');

    // Seed data
    await Skill.insertMany(skillsData);
    console.log('Skills seeded.');
    await Project.insertMany(projectsData);
    console.log('Projects seeded.');

    console.log('Database seeded successfully!');
    mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seeding process failed:', error);
    mongoose.disconnect();
    process.exit(1);
  }
};

seedDB();
