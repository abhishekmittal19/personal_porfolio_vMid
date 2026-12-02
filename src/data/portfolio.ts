export type SkillCategory =
  | "All"
  | "Frontend"
  | "Backend"
  | "Database"
  | "Tools & Cloud"
  | "Languages";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  client?: string;
  location: string;
  duration: string;
  current?: boolean;
  highlightMetric?: string;
  stack: string[];
  achievements: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Full Stack" | "Frontend";
  impactMetric: string;
  summary: string;
  architectureNotes: string[];
  highlights: string[];
  roles?: string[];
  techStack: string[];
  links: {
    github?: string;
    live?: string;
  };
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  focus: string;
}

export const portfolioData = {
  personal: {
    name: "Abhishek Mittal",
    shortName: "Abhishek",
    role: "Software Developer",
    headline: "Full-Stack MERN & Next.js Engineer",
    tagline:
      "Building high-performance enterprise web applications, role-based platforms, and scalable RESTful architectures.",
    location: "Jaipur, India",
    email: "abhishekmittal938@gmail.com",
    phone: "+91 9680784002",
    experienceYears: "2.5+",
    availability: "Open to Full-Stack / Frontend SDE Roles",
    summary:
      "Software Developer with 2.5+ years of experience building enterprise web applications, skilled in JavaScript, React.js, Node.js, Express.js, MongoDB, and Mongoose. Experienced in developing reusable UI components, RESTful APIs, secure authentication workflows, and performance-optimized applications, with a focus on full-stack MERN development.",
    socials: {
      // Replace these URLs with your exact profile handles
      github: "https://github.com/",
      linkedin: "https://www.linkedin.com/",
      leetcode: "https://leetcode.com/",
    },
  },

  metrics: [
    {
      value: "2.5+",
      label: "Years Experience",
      detail: "Enterprise web engineering & MERN stack",
    },
    {
      value: "30%",
      label: "Faster Load Times",
      detail: "Rendering & asset optimization for NTPC apps",
    },
    {
      value: "25%+",
      label: "Workflow Efficiency",
      detail: "Centralized AI Data Annotation RBAC platform",
    },
    {
      value: "3+",
      label: "Enterprise Apps",
      detail: "Production React & full-stack systems shipped",
    },
  ],

  pillars: [
    {
      title: "Frontend Architecture",
      description:
        "Modular React.js, Next.js, and TypeScript interfaces powered by Redux Toolkit, Zustand, React Query, Tailwind CSS, and MUI.",
    },
    {
      title: "Secure MERN Backends",
      description:
        "RESTful APIs in Node.js & Express.js backed by Mongoose schemas, JWT authentication, and granular Role-Based Access Control.",
    },
    {
      title: "Performance Engineering",
      description:
        "Rendering optimization, code-splitting, and asset delivery improvements delivering up to 30% faster page loads.",
    },
    {
      title: "Realtime & Cloud Ready",
      description:
        "Event-driven flows with WebSockets & Socket.IO, plus deployment experience across AWS Amplify, API Gateway, and Elastic Beanstalk.",
    },
  ],

  skills: [
    // Languages
    { name: "JavaScript (ES6+)", category: "Languages", featured: true },
    { name: "TypeScript", category: "Languages", featured: true },
    { name: "HTML5", category: "Languages" },
    { name: "CSS3", category: "Languages" },
    { name: "C / C++", category: "Languages" },
    { name: "Data Structures & Algorithms", category: "Languages" },

    // Frontend
    { name: "React.js", category: "Frontend", featured: true },
    { name: "Next.js", category: "Frontend", featured: true },
    { name: "React Hooks", category: "Frontend" },
    { name: "React Router", category: "Frontend" },
    { name: "Redux Toolkit", category: "Frontend", featured: true },
    { name: "Context API", category: "Frontend" },
    { name: "React Query", category: "Frontend", featured: true },
    { name: "Zustand", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend", featured: true },
    { name: "Material UI (MUI)", category: "Frontend" },
    { name: "SASS / SCSS", category: "Frontend" },
    { name: "Bootstrap", category: "Frontend" },
    { name: "jQuery", category: "Frontend" },
    { name: "Knockout.js", category: "Frontend" },
    { name: "Responsive Web Design", category: "Frontend" },

    // Backend
    { name: "Node.js", category: "Backend", featured: true },
    { name: "Express.js", category: "Backend", featured: true },
    { name: "RESTful APIs", category: "Backend", featured: true },
    { name: "JWT Authentication", category: "Backend" },
    { name: "Role-Based Access Control", category: "Backend" },
    { name: "WebSocket", category: "Backend" },
    { name: "Socket.IO", category: "Backend" },

    // Database
    { name: "MongoDB", category: "Database", featured: true },
    { name: "Mongoose", category: "Database", featured: true },

    // Tools & Cloud
    { name: "Git", category: "Tools & Cloud" },
    { name: "GitHub", category: "Tools & Cloud" },
    { name: "Postman", category: "Tools & Cloud" },
    { name: "Axios", category: "Tools & Cloud" },
    { name: "AJAX", category: "Tools & Cloud" },
    { name: "Webpack", category: "Tools & Cloud" },
    { name: "Vite", category: "Tools & Cloud", featured: true },
    { name: "AWS", category: "Tools & Cloud", featured: true },
    { name: "AWS Amplify", category: "Tools & Cloud" },
    { name: "API Gateway", category: "Tools & Cloud" },
    { name: "Elastic Beanstalk", category: "Tools & Cloud" },
  ] satisfies SkillItem[],

  experience: [
    {
      id: "regex-mern",
      role: "MERN Stack Developer Apprentice",
      company: "Regex Software Services",
      location: "Jaipur, India",
      // Note: Your uploaded PDF listed "January 2030 - Present" (likely a typo for 2026); update exact start month here if desired.
      duration: "Present",
      current: true,
      highlightMetric: "Full-Stack MERN & RBAC",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Mongoose", "JWT", "Postman"],
      achievements: [
        "Developing full-stack web applications using MongoDB, Express.js, React.js, and Node.js (MERN).",
        "Developing RESTful APIs using Node.js and Express.js with Mongoose schemas and MongoDB data models.",
        "Implementing JWT authentication and role-based access control for secure application workflows.",
        "Building reusable React components and integrating frontend applications with backend REST APIs.",
        "Using Git and Postman for source control, API development, testing, and debugging.",
      ],
    },
    {
      id: "iotas-ntpc-2",
      role: "Software Developer",
      company: "IOTas",
      client: "Client: NTPC",
      location: "Noida, India",
      duration: "Oct 2025 – May 2026",
      highlightMetric: "30% Faster Page Load",
      stack: ["React.js", "JavaScript (ES6+)", "REST APIs", "CSS3", "Performance"],
      achievements: [
        "Developed and maintained 3+ enterprise web applications using React.js and JavaScript, focusing on responsive and reusable frontend components.",
        "Integrated REST APIs to build dynamic, data-driven UI views in collaboration with backend development teams.",
        "Optimized rendering performance and asset delivery, reducing application page-load times by 30%.",
        "Implemented responsive layouts and ensured cross-browser compatibility across internal application modules.",
      ],
    },
    {
      id: "iotas-ntpc-1",
      role: "Software Developer",
      company: "IOTas",
      client: "Client: NTPC",
      location: "Noida, India",
      duration: "Jun 2023 – Mar 2025",
      highlightMetric: "Enterprise UI Systems",
      stack: ["JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap", "jQuery", "Knockout.js", "AJAX"],
      achievements: [
        "Developed responsive web interfaces using JavaScript (ES6+), HTML5, CSS3, Bootstrap, jQuery, and Knockout.js.",
        "Built and maintained reusable modules for enterprise web applications and integrated REST APIs using AJAX for dynamic data.",
        "Collaborated with backend developers to implement new features, resolve UI issues, and improve application functionality.",
        "Fixed UI bugs and optimized usability, performance, responsive layouts, and cross-browser compatibility.",
      ],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: "annotation-activity-dashboard",
      title: "Annotation Activity Dashboard",
      subtitle: "Full-Stack AI Data Annotation Platform",
      category: "Full Stack",
      impactMetric: "30% less manual coordination • 25% higher efficiency",
      summary:
        "Centralized AI data annotation platform built with Next.js, React, Node.js, Express, and MongoDB featuring end-to-end task assignment, review management, and multi-role RBAC.",
      roles: ["Admin", "Manager", "Annotator", "Reviewer"],
      architectureNotes: [
        "JWT stateless authentication paired with middleware-enforced Role-Based Access Control (RBAC) across 4 operational tiers.",
        "Modular RESTful API endpoints for task lifecycle assignment, annotation submission, peer review status transitions, and notification tracking.",
        "Targeted a 30% reduction in manual coordination overhead and 25% workflow efficiency gain via centralized task queues.",
      ],
      highlights: [
        "Developed a full-stack AI Data Annotation Platform using React.js, Next.js, Node.js, Express.js, and MongoDB.",
        "Integrated 4 role-based workflows (Admin, Manager, Annotator, Reviewer) with JWT authentication and RBAC.",
        "Built RESTful APIs for task assignment, annotation, review management, and notification tracking.",
        "Targeted 30% reduction in manual coordination and 25% improvement in workflow efficiency through centralized task management.",
      ],
      techStack: [
        "Next.js",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "RBAC",
      ],
      links: {
        github: "https://github.com/",
      },
    },
    {
      id: "ntpc-internal-apps",
      title: "NTPC Internal Web Applications",
      subtitle: "Enterprise Operational Dashboards & Portals",
      category: "Frontend",
      impactMetric: "Real-time operational data • 3+ enterprise modules",
      summary:
        "Suite of responsive enterprise web applications built for NTPC operational teams featuring dynamic REST-driven views, client-side routing, and reusable component architecture.",
      architectureNotes: [
        "Component-driven architecture built with React.js and custom React Hooks for predictable state & API synchronization.",
        "Client-side route orchestration with React Router for seamless multi-module navigation without full-page reloads.",
        "Consistent, accessible UI patterns engineered for cross-browser enterprise environments.",
      ],
      highlights: [
        "Developed responsive internal web applications using React.js, React Hooks, JavaScript, and CSS.",
        "Integrated RESTful APIs to display dynamic and real-time operational data.",
        "Implemented client-side navigation using React Router.",
        "Developed reusable components to improve consistency and maintainability across application modules.",
      ],
      techStack: [
        "React.js",
        "React Hooks",
        "React Router",
        "JavaScript (ES6+)",
        "RESTful APIs",
        "CSS3",
      ],
      links: {},
    },
    {
      id: "elvis-portal",
      title: "Elvis Portal",
      subtitle: "Enterprise Company Management System",
      category: "Full Stack",
      impactMetric: "4 Core Enterprise Modules Shipped",
      summary:
        "Internal company management portal unifying Leave Management, Attendance tracking, Client Requirements, and Bug Tracking into a single responsive dashboard suite.",
      architectureNotes: [
        "Reusable dashboard widgets using Knockout.js data-binding, jQuery, and Bootstrap grid layouts.",
        "Asynchronous AJAX API integration for live data retrieval and state updates across HR & engineering workflows.",
        "Cross-browser compatibility and responsive behavior tuned for desktop and mobile internal usage.",
      ],
      highlights: [
        "Developed Leave Management, Attendance, Client Requirements, and Bug Tracking modules.",
        "Built reusable dashboard components using JavaScript, HTML5, CSS3, Bootstrap, jQuery, and Knockout.js.",
        "Integrated backend APIs using AJAX for dynamic data retrieval and updates.",
        "Improved responsive behavior, usability, and cross-browser compatibility across modules.",
      ],
      techStack: [
        "JavaScript (ES6+)",
        "Knockout.js",
        "jQuery",
        "Bootstrap",
        "HTML5",
        "CSS3",
        "AJAX",
      ],
      links: {},
    },
  ] satisfies ProjectItem[],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech.) in Computer Science & Engineering",
      institution: "GLA University",
      location: "Mathura, India",
      duration: "Aug 2019 – May 2023",
      focus: "Computer Science & Engineering, Data Structures & Algorithms, Web Engineering",
    },
  ] satisfies EducationItem[],
};
