export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  stack: string[];
  highlights: string[];
  architecture: {
    layer: string;
    detail: string;
  }[];
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  tag: string;
}

export interface SkillCategory {
  id: "frontend" | "backend" | "databases" | "tools";
  label: string;
  description: string;
  items: string[];
}

export const RESUME = {
  name: "Vishal O",
  initials: "VO",
  headline: "Full-Stack Developer",
  tagline: "React · Spring Boot · .NET · SQL Server",
  location: "Chennai, India",
  phone: "9384607733",
  phoneHref: "tel:+919384607733",
  whatsapp: "https://wa.me/919384607733",
  email: "vishalprakash9372@gmail.com",
  emailHref: "mailto:vishalprakash9372@gmail.com",
  linkedin: "https://www.linkedin.com/in/vishalomprakash-/",
  // Note: GitHub URL was not listed in vishal-resume.pdf; update this handle if yours differs
  github: "https://github.com/vishalomprakash",
  resumePdf: "/vishal-resume.pdf",
  summary:
    "Engineering graduate and Trainee Software Engineer with hands-on experience building full-stack web applications using React.js, Spring Boot, .NET, and SQL Server. Sole developer on a Vendor Portal product and an F&B management system — owning schema design, REST API development, and responsive UI delivery. Strong foundation in Java, TypeScript, and database operations; seeking a software engineering role to build scalable, production-grade systems.",

  skills: [
    {
      id: "frontend",
      label: "Frontend",
      description: "Component-driven interfaces, responsive design systems, and cross-platform UI.",
      items: [
        "React.js",
        "React Native",
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Material UI",
        "Responsive Design",
        "PWA",
      ],
    },
    {
      id: "backend",
      label: "Backend",
      description: "RESTful API architecture, business logic, authentication, and RBAC.",
      items: [
        "Java",
        "Spring Framework",
        "Spring Boot",
        "REST APIs",
        ".NET (C#)",
        "Node.js",
      ],
    },
    {
      id: "databases",
      label: "Databases",
      description: "Schema design, CRUD pipelines, stored procedures, and query optimization.",
      items: [
        "MS SQL Server",
        "MySQL",
        "MongoDB",
        "Schema Design",
        "Stored Procedures",
        "Query Optimization",
      ],
    },
    {
      id: "tools",
      label: "Tools & Workflow",
      description: "Version control, API verification, and Agile sprint delivery.",
      items: [
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
        "IntelliJ IDEA",
        "Agile / Scrum",
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      role: "Trainee Software Engineer",
      company: "Aadasteck",
      period: "Apr 2025 – Present",
      location: "Chennai, India",
      stack: ["React.js", "Spring Boot", ".NET (C#)", "MS SQL Server", "MySQL"],
      highlights: [
        "Engaged in full-stack web application development across React.js front ends and Spring Boot / .NET back ends, delivering features from requirements through release.",
        "Debugged and resolved application issues via root-cause analysis; implemented performance enhancements to REST API endpoints and database queries.",
        "Collaborated with senior developers in Agile sprints — standups, code reviews, sprint planning — handling basic database operations in SQL Server and MySQL across CRUD flows.",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "vendor-portal",
      title: "Vendor Portal Management",
      subtitle: "End-to-End Procurement & Vendor Lifecycle Platform",
      role: "Sole Full-Stack Developer",
      stack: ["React.js", ".NET (C#)", "MS SQL Server", "Material UI", "REST APIs"],
      highlights: [
        "Built a full-stack Vendor Portal for end-to-end vendor onboarding, product cataloguing, and purchase order lifecycle management.",
        "Developed responsive, component-driven UI using React.js and Material UI; integrated REST APIs for seamless frontend–backend communication with real-time data updates.",
        "Implemented complete CRUD operations for vendor master data, product listings, purchase orders, and reference/master data modules.",
        "Built authentication, form validation, advanced filtering, and search — wrote optimized SQL queries and managed schema operations in MS SQL Server covering joins across vendor, product, and transaction tables.",
        "Participated in end-to-end testing, bug fixing, and iterative debugging to stabilise the application before release.",
      ],
      architecture: [
        {
          layer: "Presentation",
          detail: "React.js + Material UI with validated onboarding forms, filtering & live state updates",
        },
        {
          layer: "API & Auth",
          detail: ".NET (C#) REST APIs handling authentication, master data & PO lifecycle",
        },
        {
          layer: "Data Layer",
          detail: "MS SQL Server relational schema with multi-table joins & optimized queries",
        },
      ],
      metrics: [
        { label: "Ownership", value: "Sole Dev" },
        { label: "Core Modules", value: "4+" },
        { label: "Data Engine", value: "SQL Server" },
      ],
    },
    {
      id: "fnb-system",
      title: "F&B — Food & Beverage Management System",
      subtitle: "POS, Inventory, Billing & Role-Based Operations Suite",
      role: "Sole Full-Stack Developer",
      stack: ["React.js", "Java Spring Boot", "MySQL", "REST APIs"],
      highlights: [
        "Built a full-stack F&B platform covering product catalogue, inventory, billing, order processing, customer records, and sales reports with authentication and role-based access control.",
        "Designed DB schema and CRUD APIs for all core entities; integrated billing logic with tax computation, multi-payment-mode support, and real-time inventory deductions on order placement.",
      ],
      architecture: [
        {
          layer: "Presentation",
          detail: "React.js responsive POS, catalogue, customer records & sales reporting views",
        },
        {
          layer: "API & RBAC",
          detail: "Java Spring Boot REST APIs with authentication, RBAC & tax/billing engine",
        },
        {
          layer: "Data Layer",
          detail: "MySQL schema with real-time inventory deduction on order placement",
        },
      ],
      metrics: [
        { label: "Ownership", value: "Sole Dev" },
        { label: "Security", value: "RBAC" },
        { label: "Data Engine", value: "MySQL" },
      ],
    },
  ] as ProjectItem[],

  education: [
    {
      degree: "Bachelor of Engineering, Mechanical Engineering",
      institution: "SRM Institute of Science and Technology",
      period: "2020 – 2024",
      tag: "B.E.",
    },
    {
      degree: "HSC (Higher Secondary Certificate)",
      institution: "Sethu Bhaskara Matriculation Higher Secondary School",
      period: "2020",
      tag: "HSC",
    },
    {
      degree: "SSLC (Secondary School Leaving Certificate)",
      institution: "Sethu Bhaskara Matriculation Higher Secondary School",
      period: "2018",
      tag: "SSLC",
    },
  ] as EducationItem[],
};
