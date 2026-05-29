export const siteMeta = {
  name: 'Rana Waseem',
  title: 'Full Stack Developer',
  typedStrings: [
    'Software Engenier',
    'Full Stack Developer',
    'React Developer',
    'MERN Stack Developer',
    'Application Developer',
    'Web Developer',
    
  ],
  tagline: 'I craft fast, accessible web experiences with clean code and thoughtful design.',
  email: 'waseemrana8819@gmail.com',
  location: 'Pakistan',
  social: {
    github: 'https://github.com/waseem-asghar-320',
    linkedin: 'https://www.linkedin.com/in/waseem-asghar-8046bb397/',
    twitter: 'https://twitter.com',
  },
};

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const skills = [
  {
    id: 'html',
    name: 'HTML',
    level: 90,
    icon: '📄',
    description: 'Semantic markup, accessibility, and structured web pages',
  },
  {
    id: 'css',
    name: 'CSS',
    level: 88,
    icon: '🎨',
    description: 'Responsive layouts, flexbox, grid, and modern styling',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 85,
    icon: '⚡',
    description: 'DOM manipulation, ES6+, async programming, and APIs',
  },
  {
    id: 'react',
    name: 'React',
    level: 82,
    icon: '⚛️',
    description: 'Components, hooks, state management, and SPA development',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    level: 80,
    icon: '🟢',
    description: 'Server-side JavaScript, npm, and backend runtime',
  },
  {
    id: 'express',
    name: 'Express',
    level: 78,
    icon: '🚂',
    description: 'REST APIs, middleware, routing, and server architecture',
  },
  {
    id: 'sql',
    name: 'SQL',
    level: 75,
    icon: '🗃️',
    description: 'Queries, joins, schemas, and relational database design',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    level: 75,
    icon: '🍃',
    description: 'NoSQL databases, documents, and data modeling',
  },
  {
    id: 'c',
    name: 'C Language',
    level: 70,
    icon: '©️',
    description: 'Fundamentals, pointers, memory management, and logic',
  },
];

export const defaultProjectThumbnail = '/thumbnail-1.png';

export const projects = [
  {
    id: 'ecommerce',
    title: 'Tailor Management System',
    description:
      'A full-stack e-commerce platform with cart, checkout, and admin dashboard. Built for performance and conversion.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    thumbnail: '/thumbnail-1.png',
    liveUrl: 'https://tailor-management-three.vercel.app',
    repoUrl: 'https://github.com/waseem-asghar-320/Tailor-Management.git',
    featured: true,
  },
  {
    id: 'dashboard',
    title: 'Rejuice',
    description:
      'Real-time analytics dashboard with interactive charts, role-based access, and exportable reports.',
    tags: ['React', 'D3.js', 'WebSockets'],
    thumbnail: '/rejuice-thumbnail.png',
    liveUrl: 'https://rejouice-psi.vercel.app/',
    repoUrl: 'https://github.com/waseem-asghar-320/Rejouice.git',
    featured: true,
  },
  {
    id: 'taskflow',
    title: 'Roofing',
    description:
      'Collaborative project management app with drag-and-drop boards, notifications, and team workspaces.',
    tags: ['React', 'Firebase', 'CSS Modules'],
    thumbnail: '/roofing-thumbnail.png',
    liveUrl: 'https://roofing-peach.vercel.app/',
    repoUrl: 'https://github.com/waseem-asghar-320/Roofing.git',
    featured: false,
  },
  {
    id: 'weather',
    title: 'Priceoyo-Clone',
    description:
      'Beautiful weather application with geolocation, 7-day forecasts, and animated weather visualizations.',
    tags: ['React', 'OpenWeather API', 'PWA'],
    thumbnail: '/priceoyo-thumbnail.png',
    liveUrl: 'https://priceoyo-clone.vercel.app/',
    repoUrl: 'https://github.com/waseem-asghar-320/Priceoyo.git',
    featured: false,
  },
];

export const experience = [
  {
    id: 'exp-1',
    role: 'Frontend Developer',
    company: 'Tech Forg Solutions',
    period: '2024 — Present',
    description:
      'Lead UI development for SaaS products. Mentor junior developers, establish design systems, and ship features used by 50k+ users.',
    highlights: ['React design system', '40% performance gain', 'Team mentorship'],
  },
  {
    id: 'exp-2',
    role: 'Full-Stack Developer',
    company: 'Digital Craft Studio',
    period: '2022 — 2023',
    description:
      'Built client-facing web applications end-to-end. Collaborated with designers and product managers on agile sprints.',
    highlights: ['15+ client projects', 'API architecture', 'Mobile-first delivery'],
  },
  {
    id: 'exp-3',
    role: 'Junior Web Developer',
    company: 'StartUp Hub',
    period: '2020 — 2021',
    description:
      'Developed marketing sites and internal tools. Gained foundation in modern JavaScript, version control, and deployment.',
    highlights: ['WordPress to React migration', 'CI/CD setup', 'Unit testing'],
  },
];
