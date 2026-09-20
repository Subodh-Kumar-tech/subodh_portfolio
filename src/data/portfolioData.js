export const PERSONAL_INFO = {
  name: "Subodh Kumar",
  title: "Software Engineer & Full Stack Developer",
  tagline: "I build robust backend systems, scalable web applications, and data-driven tools.",
  location: "Based in Bihar, India — Available worldwide.",
  email: "subodhkumar31122002@gmail.com",
  phone: "+91 9798878794",
  resumePath: "/Subodh_Kumar_Resume.pdf",
  profileImage: "/profile.jpg",
  links: {
    github: "https://github.com/Subodh-Kumar-tech",
    linkedin: "https://www.linkedin.com/in/subodh-kumar-tech"
  },
  codeSnippet: {
    name: "Subodh Kumar",
    role: "Software Engineer",
    builds: "fullstack × systems",
    stack: ["Java", "JavaScript", "SQL", "React", "Node.js"]
  }
};

export const CAPABILITIES = [
  {
    number: "01",
    title: "Full-Stack Development",
    description: "Building responsive, component-driven web applications with clean client-server boundaries.",
    skills: ["React.js", "JavaScript (ES6+)", "Node.js", "Express.js", "Responsive Layouts"]
  },
  {
    number: "02",
    title: "Backend & Systems",
    description: "Engineering robust, maintainable server architectures following object-oriented principles.",
    skills: ["Java", "Spring Boot", "RESTful APIs", "JDBC", "Exception Handling"]
  },
  {
    number: "03",
    title: "Database Engineering",
    description: "Designing relational schemas, document collections, and optimized queries for persistent storage.",
    skills: ["PostgreSQL", "MySQL", "MongoDB Atlas", "SQL Query Tuning", "PreparedStatements"]
  },
  {
    number: "04",
    title: "AI & Data Solutions",
    description: "Transforming government and enterprise datasets into automated pipelines and conversational tools.",
    skills: ["Python", "Groq API Chatbots", "Power BI", "GIS Integration", "Data Pipelines"]
  }
];

export const PROJECTS = [
  {
    id: "urban-pulse",
    title: "Urban Pulse",
    subtitle: "Smart City Problem Reporting Platform",
    tag: "Full-Stack Civic Tech",
    period: "2025 – 2026",
    description: "A comprehensive civic issue reporting system enabling citizens to geo-tag local urban infrastructure problems with real-time complaint tracking and municipal admin triage.",
    technologies: ["Node.js", "Express.js", "MongoDB Atlas", "Bootstrap", "REST APIs"],
    highlights: [
      "End-to-end complaint lifecycle management with secure user authentication",
      "Image upload support and geolocation-based issue tagging",
      "Municipal admin triage dashboard for department routing and resolution",
      "Modular REST APIs integrated with MongoDB Atlas for scalable cloud storage"
    ],
    links: {
      github: "https://github.com/Subodh-Kumar-tech",
      live: null
    }
  },
  {
    id: "student-management",
    title: "Student Management System",
    subtitle: "Modular Desktop CRUD Application",
    tag: "Java & Relational DB",
    period: "2026",
    description: "A desktop-grade student record system engineered using pure Object-Oriented Programming (OOP) in Java, backed by MySQL via JDBC for reliable transactional persistence.",
    technologies: ["Java", "JDBC", "MySQL", "OOP Design"],
    highlights: [
      "Modular CRUD operations: registration, search, profile updates, and deletion",
      "Secure database connectivity utilizing JDBC PreparedStatements against SQL injection",
      "Defensive input validation and robust structured exception handling",
      "Clean separation of data access (DAO pattern) from business logic"
    ],
    links: {
      github: "https://github.com/Subodh-Kumar-tech",
      live: null
    }
  }
];

export const EXPERIENCE = [
  {
    role: "Data Analytics, AI & GIS Intern",
    organization: "Planning & Development Department, Govt. of Bihar",
    location: "Patna, Bihar",
    period: "Dec 2025 – Jan 2026",
    tag: "Government Sector",
    description: "Delivered data-driven tools and evaluated public-sector AI/GIS solutions in a production government setting.",
    bullets: [
      "Cleaned, transformed, and analyzed government datasets in PostgreSQL, supporting Power BI executive dashboards.",
      "Designed and evaluated AI chatbot architectures; tested GenBI and built a rapid prototype chatbot using the Groq API.",
      "Engineered a Python-based Automated Weather Bulletin Generator producing bilingual (English & Hindi) meteorological reports.",
      "Collaborated on GIS weather systems and sensor networks (AWS/ARG) within HPC-backed data infrastructure."
    ]
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    name: "Discover",
    summary: "Understand the core problem, user requirements, constraints, and system specifications."
  },
  {
    step: "02",
    name: "Architect",
    summary: "Design database schemas, API contracts, OOP domain models, and data workflows."
  },
  {
    step: "03",
    name: "Develop",
    summary: "Write clean, modular code with defensive validation, error handling, and performance in mind."
  },
  {
    step: "04",
    name: "Deploy & Optimize",
    summary: "Test thoroughly, tune SQL query execution paths, and deploy reliable, scalable solutions."
  }
];

export const MILESTONES = [
  { value: "8.41 / 10", label: "B.Tech CGPA", sub: "CSE • GECK (BEU Patna)" },
  { value: "200+", label: "DSA Solved", sub: "LeetCode & GeeksforGeeks" },
  { value: "Top 5%", label: "NPTEL Elite", sub: "IIT Madras • Operating Systems" },
  { value: "Govt Sector", label: "Internship", sub: "Govt. of Bihar • AI & GIS" }
];

export const EDUCATION_LIST = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Government Engineering College, Kaimur (GECK)",
    affiliation: "Bihar Engineering University (BEU), Patna",
    period: "2022 – 2026",
    grade: "CGPA: 8.41 / 10.0",
    coursework: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Software Engineering"]
  },
  {
    degree: "12th (Intermediate)",
    institution: "K.S.T. College, Salempur, Biharsharif, Nalanda",
    affiliation: "BSEB (2021)",
    grade: "73%"
  },
  {
    degree: "10th (Matriculation)",
    institution: "UTTKRAMIT M.S. Lodipur, Nalanda",
    affiliation: "BSEB (2019)",
    grade: "79%"
  }
];
