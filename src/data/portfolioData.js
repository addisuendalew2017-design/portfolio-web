
export const PROFILE = {
  brand: "Addisu.E",
  name: "Addisu Endalew",
  roles: [
    "Full-Stack Developer",
    "Node.js & Express Architect",
    "React & UI Engineer",
    "AI Workflow Builder",
  ],
  bio: "Full-stack developer building modern, scalable web applications with Node.js, Express, MySQL, React, and AI workflows—focused on clean architecture and reliable user experiences.",
};

export const SOCIAL_LINKS = [
  {
    id: "email",
    label: "Email",
    value: "addisuendalew2017@gmail.com", // update if different
    href: "mailto:addisuendalew2017@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    value: "https://github.com/addisuendalew2017",
    href: "https://github.com/addisuendalew2017",
  },
  {
    id: "phone",
    label: "Phone",
    value: "+251921281878",
    href: "tel:+251921281878",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "https://linkedin.com/in/your-username",
    href: "https://linkedin.com/in/your-username",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "https://wa.me/251921281878",
    href: "https://wa.me/251921281878",
  },
  {
    id: "telegram",
    label: "Telegram",
    value: "https://t.me/your_username",
    href: "https://t.me/your_username",
  },
];

export const PROJECTS = [
  {
    id: "netflix",
    title: "Netflix Clone",
    category: "Frontend",
    description:
      "A responsive streaming platform UI with dynamic movie categories, TMDB API integration, trailer previews, and smooth horizontal carousels.",
    tags: ["React", "JavaScript", "CSS3", "REST API"],
    github: "git@github.com:addisuendalew2017-design/netflix.git",
    demo: "https://netflixclone2.addisuendalew.com",
    accent: "#e50914",
  },
  {
    id: "chatgpt",
    title: "ChatGPT Clone",
    category: "AI & Full-Stack",
    description:
      "An interactive AI chat application featuring streaming responses, conversation history, prompt templates, and a clean markdown-ready interface.",
    tags: ["React", "Node.js", "Express", "AI API"],
    github: "git@github.com:addisuendalew2017-design/my-chatgpt-project.git",
    demo: "https://gptclone.addisuendalew.com",
    accent: "#10a37f",
  },
  {
    id: "evangadi",
    title: "AI-Powered Evangadi Forum",
    category: "AI & Full-Stack",
    description:
      "A full-stack Q&A forum with JWT authentication, layered Express backend (routes, validations, controllers, services), MySQL, and RAG-based AI document querying.",
    tags: ["React", "Node.js", "Express", "MySQL", "RAG AI"],
    github: "git@github.com:addisuendalew2017-design/AI-evangadi-forum.git",
    demo: "https://evangadiforum.addisuendalew.com",
    accent: "#0ea5e9",
  },
];

export const SKILLS = [
  {
    group: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "Bootstrap",
      "JavaScript (ES6+)",
      "React.js",
      "Vite",
    ],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "Express Validator",
    ],
  },
  {
    group: "Database & AI",
    items: [
      "MySQL",
      "mysql2",
      "SQL Schema Design",
      "Gemini API",
      "RAG Workflows",
    ],
  },
  {
    group: "Tools & Workflow",
    items: [
      "Git & GitHub",
      "VS Code",
      "Postman",
      "cPanel Deployment",
      "Clean Architecture",
    ],
  },
];

export const SERVICES = [
  {
    title: "Full-Stack Web Apps",
    description:
      "End-to-end scalable SPAs using React on the frontend and Node.js, Express, and MySQL on the backend.",
  },
  {
    title: "Backend API Architecture",
    description:
      "Clean layered APIs (routes, validations, controllers, services) with secure JWT authentication and input validation.",
  },
  {
    title: "AI & RAG Integration",
    description:
      "Embedding intelligent assistants, document querying, and automated AI workflows directly into your web applications.",
  },
];
