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
    color: "#4F46E5"
  },
  {
    title: "AI Resume Builder",
    tag: "AI Powered",
    desc: "Intelligent resume generator using OpenAI API. Analyzes job descriptions and tailors resume content with live preview and PDF export.",
    tech: ["React", "Python", "OpenAI", "FastAPI", "PDF.js"],
    color: "#7C3AED"
  },
  {
    title: "Portfolio Website",
    tag: "Design + Dev",
    desc: "An immersive, cinematic personal portfolio featuring advanced animations, cursor effects, 3D interactions and cinematic scroll reveals.",
    tech: ["HTML", "CSS", "GSAP", "Vanilla JS", "ScrollTrigger"],
    color: "#818CF8"
  },
  {
    title: "Power BI Dashboard",
    tag: "Data Viz",
    desc: "Interactive business intelligence dashboard with real-time KPIs, drill-through analytics, and executive-level reporting automation.",
    tech: ["Power BI", "DAX", "SQL", "Python", "Azure"],
    color: "#6366F1"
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
