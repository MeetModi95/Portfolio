import type { ComponentType } from 'react';
import { 
  IconAbout, IconProjects, IconSkills, IconExperience,
  IconEducation, IconResume, IconContact, IconTerminal
} from '@/components/ui/FlaticonIcons';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  demo: string;
  category: 'analysis' | 'visualization' | 'database' | 'modeling';
}

export interface Skill {
  name: string;
  level: number;
  icon: ComponentType<{ size?: number; className?: string }>;
  color: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  company: string;
  position: string;
  dates: string;
  responsibilities: string[];
  technologies: string[];
  logo: string;
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
  coursework: string[];
  achievements: string[];
  logo: string;
}

export interface DesktopIcon {
  id: string;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  color: string;
  windowId: string;
}

export const portfolioData = {
  name: "Meet Modi",
  title: "Data Analyst",
  tagline: "Specializing in Data Engineering, BI, Predictive Modeling & Data Visualization",
  location: "New Jersey, USA",
  email: "beingmeet26@gmail.com",
  github: "https://github.com",
  linkedin: "https://www.linkedin.com/in/meetmodi95/",
  twitter: "https://twitter.com",
  website: "https://www.linkedin.com/in/meetmodi95/",
  
  about: {
    bio: `Data Analyst with 2+ years of experience in e-commerce and retail, specializing in data engineering, business intelligence, predictive modeling, and data visualization. Proficient in SQL, Python, PySpark, SAP, Oracle ERP, Power BI, Tableau, Snowflake, Azure, and AI-assisted analytics to drive data-driven decision-making, improve forecast accuracy, optimize inventory, automate reporting, and reduce operational costs.`,
    interests: ["Data Analytics", "Data Engineering", "Business Intelligence", "Predictive Modeling", "Supply Chain Optimization"],
    philosophy: "Without data, you are just another person with an opinion. Data tells the true story."
  },

  projects: [
    {
      id: "1",
      title: "AI-Driven Demand Forecaster",
      description: "Optimized demand forecasting models using SQL, Python, Snowflake, and SAP IBP, improving forecast accuracy by 31% and strengthening inventory availability across U.S. fulfillment centers for Wayfair.",
      image: "",
      technologies: ["Python", "SQL", "Snowflake", "SAP IBP", "Machine Learning"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "modeling"
    },
    {
      id: "2",
      title: "Multi-Terabyte Retail ETL Pipeline",
      description: "Engineered robust data pipelines and processed multi-terabyte datasets using PySpark, Databricks, Azure Synapse Analytics, and Snowflake to enable data-driven inventory optimization.",
      image: "",
      technologies: ["PySpark", "Databricks", "Azure Synapse", "Snowflake", "ETL Pipelines"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "database"
    },
    {
      id: "3",
      title: "Automated Logistics KPI Dashboard",
      description: "Developed automated executive logistics performance dashboards using Power BI, Tableau, Oracle Database, and Advanced Excel, reducing report prep time from 8 hours to under 1 hour for Flipkart.",
      image: "",
      technologies: ["Power BI", "Tableau", "Oracle DB", "Excel", "KPI Reporting"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "visualization"
    },
    {
      id: "4",
      title: "Last-Mile Transportation Analytics",
      description: "Transformed nationwide transportation data analytics using SQL, Python, SSIS, and Transportation Management Systems (TMS), improving on-time delivery by 19% and reducing reverse logistics costs by 14%.",
      image: "",
      technologies: ["SQL", "Python", "SSIS", "TMS", "Data Analysis"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "analysis"
    },
    {
      id: "5",
      title: "S&OP Executive KPI Monitor",
      description: "Developed S&OP strategies using predictive analytics and Generative AI (Microsoft Fabric, Copilot, ChatGPT) to enable leadership to monitor 50+ enterprise KPIs with near real-time operational visibility.",
      image: "",
      technologies: ["Generative AI", "Microsoft Fabric", "Power BI", "Copilot", "S&OP"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      category: "modeling"
    }
  ] as Project[],

  skillCategories: [
    {
      title: "Programming & Data Processing",
      skills: [
        { name: "SQL", level: 95, icon: IconTerminal, color: "#4169E1" },
        { name: "Python", level: 90, icon: IconTerminal, color: "#3776AB" },
        { name: "PySpark", level: 82, icon: IconTerminal, color: "#E25A1B" },
        { name: "ETL Pipelines", level: 90, icon: IconSkills, color: "#150458" },
      ]
    },
    {
      title: "Data Analysis & Modeling",
      skills: [
        { name: "Predictive Analytics", level: 88, icon: IconSkills, color: "#EA580C" },
        { name: "Statistical Analysis", level: 85, icon: IconSkills, color: "#FF9900" },
        { name: "Demand Planning", level: 85, icon: IconSkills, color: "#DB2777" },
        { name: "Inventory Optimization", level: 88, icon: IconSkills, color: "#16A34A" },
        { name: "Trend & Variance Analysis", level: 85, icon: IconSkills, color: "#0D9488" },
      ]
    },
    {
      title: "Business Intelligence & Reporting",
      skills: [
        { name: "Power BI", level: 92, icon: IconProjects, color: "#F2C811" },
        { name: "Tableau", level: 88, icon: IconProjects, color: "#E97627" },
        { name: "Advanced Excel", level: 90, icon: IconSkills, color: "#107C41" },
        { name: "Dashboard Development", level: 92, icon: IconProjects, color: "#2563EB" },
        { name: "KPI & Executive Reporting", level: 90, icon: IconResume, color: "#7C3AED" },
      ]
    },
    {
      title: "Cloud & Data Platforms",
      skills: [
        { name: "Microsoft Azure", level: 82, icon: IconSkills, color: "#0089D6" },
        { name: "AWS", level: 78, icon: IconSkills, color: "#FF9900" },
        { name: "Snowflake", level: 85, icon: IconResume, color: "#29B5E8" },
        { name: "Databricks", level: 80, icon: IconResume, color: "#FF3621" },
        { name: "Azure Synapse Analytics", level: 80, icon: IconSkills, color: "#0072C6" },
        { name: "Azure Data Factory", level: 85, icon: IconSkills, color: "#4B0082" },
      ]
    },
    {
      title: "ERP & Supply Chain Apps",
      skills: [
        { name: "SAP S/4HANA & IBP", level: 85, icon: IconProjects, color: "#0091FF" },
        { name: "SAP ECC, MM, SD", level: 82, icon: IconProjects, color: "#023059" },
        { name: "Oracle ERP Cloud", level: 80, icon: IconProjects, color: "#F40000" },
        { name: "Manhattan WMS & TMS", level: 82, icon: IconSkills, color: "#808080" },
      ]
    },
    {
      title: "AI & Collaboration Tools",
      skills: [
        { name: "Generative AI & Copilots", level: 85, icon: IconTerminal, color: "#9E00FF" },
        { name: "Prompt Engineering", level: 88, icon: IconTerminal, color: "#FF007F" },
        { name: "Agile & Jira/Confluence", level: 90, icon: IconSkills, color: "#0052CC" },
        { name: "Stakeholder Management", level: 88, icon: IconAbout, color: "#0D9488" },
      ]
    }
  ] as SkillCategory[],

  experience: [
    {
      company: "Wayfair",
      position: "Data Analyst",
      dates: "Aug 2025 – Jan 2026",
      responsibilities: [
        "Optimized AI-driven demand forecasting using SQL, Python, Snowflake, and SAP IBP, improving forecast accuracy by 31% across U.S. fulfillment centers.",
        "Engineered robust data pipelines processing multi-terabyte datasets using PySpark, Databricks, Azure Synapse, and Snowflake to enable inventory optimization.",
        "Developed automated executive dashboards with Power BI and Tableau, reducing manual reporting by 80% and saving 20 analyst hours per week.",
        "Analyzed supplier lead-time performance (Oracle SCM Cloud, SAP MM) and S&OP strategies (Microsoft Fabric, Generative AI) for enterprise KPIs."
      ],
      technologies: ["Python", "SQL", "Snowflake", "PySpark", "Databricks", "Azure Synapse", "Power BI", "Tableau"],
      logo: ""
    },
    {
      company: "Flipkart",
      position: "Data Analyst",
      dates: "Jan 2022 – Jul 2024",
      responsibilities: [
        "Transformed nationwide transportation data using SQL, Python, Power BI, SSIS, and TMS, improving on-time delivery by 19% and reducing reverse logistics costs by 14%.",
        "Automated logistics performance monitoring, reducing report preparation time from 8 hours to under 1 hour.",
        "Analyzed carrier allocation and route performance data to identify last-mile bottlenecks across nationwide networks.",
        "Enhanced warehouse dispatch planning using Manhattan WMS, SAP SD, and Power BI, contributing to ₹18+ Crore in annual logistics cost savings."
      ],
      technologies: ["SQL", "Python", "Power BI", "Tableau", "SSIS", "TMS", "Manhattan WMS", "SAP SD"],
      logo: ""
    }
  ] as Experience[],

  education: [
    {
      institution: "Montclair State University",
      degree: "Master of Science in Computer Science",
      year: "Graduating May 2026",
      coursework: ["Data Analytics & Mining", "Database Systems", "Applied Statistics", "Machine Learning", "Algorithms"],
      achievements: ["GPA: 3.7/4", "Graduate Assistant Research Scholar"],
      logo: ""
    }
  ] as Education[],

  desktopIcons: [
    { id: "about", label: "About Me", icon: IconAbout, color: "#4F46E5", windowId: "about" },
    { id: "projects", label: "Projects", icon: IconProjects, color: "#7C3AED", windowId: "projects" },
    { id: "skills", label: "Skills", icon: IconSkills, color: "#0D9488", windowId: "skills" },
    { id: "experience", label: "Experience", icon: IconExperience, color: "#EA580C", windowId: "experience" },
    { id: "education", label: "Education", icon: IconEducation, color: "#DB2777", windowId: "education" },
    { id: "resume", label: "Resume", icon: IconResume, color: "#16A34A", windowId: "resume" },
    { id: "contact", label: "Contact", icon: IconContact, color: "#2563EB", windowId: "contact" },
    { id: "terminal", label: "Terminal", icon: IconTerminal, color: "#1E293B", windowId: "terminal" },
  ] as DesktopIcon[]
};

export const windowMeta: Record<string, { 
  title: string; 
  accentColor: string; 
  icon: ComponentType<{ size?: number; className?: string }>; 
  width: number; 
  height: number 
}> = {
  about: { title: "About Me", accentColor: "#4F46E5", icon: IconAbout, width: 580, height: 500 },
  projects: { title: "Projects", accentColor: "#7C3AED", icon: IconProjects, width: 750, height: 550 },
  skills: { title: "Skills", accentColor: "#0D9488", icon: IconSkills, width: 650, height: 500 },
  experience: { title: "Experience", accentColor: "#EA580C", icon: IconExperience, width: 620, height: 520 },
  education: { title: "Education", accentColor: "#DB2777", icon: IconEducation, width: 580, height: 480 },
  resume: { title: "Resume", accentColor: "#16A34A", icon: IconResume, width: 650, height: 580 },
  contact: { title: "Contact", accentColor: "#2563EB", icon: IconContact, width: 550, height: 520 },
  terminal: { title: "Terminal", accentColor: "#1E293B", icon: IconTerminal, width: 600, height: 420 },
};
