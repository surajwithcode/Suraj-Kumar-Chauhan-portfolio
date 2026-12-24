import { Project, Experience, SkillCategory, Education } from './types';

export const PERSONAL_INFO = {
  name: 'Suraj Kumar Chauhan',
  title: 'Software Developer',
  tagline: 'B.sc(hons)cs (2025)',
  bio: 'I am a Bachelor of Science in Computer Science graduate passionate about building scalable web applications, solving real-world problems, and learning emerging technologies.',
  statusBadge: 'Open to Opportunities & Collaborations',
  aboutMe: `I am a Bachelor of Science in Computer Science graduate passionate about building scalable web applications and AI-powered solutions. My expertise includes Core Java, TypeScript, Angular, React, SQL Server, and REST APIs. I enjoy solving real-world problems through clean, efficient code and continuously learning emerging technologies such as Generative AI, RAG, and Cloud Computing. I am seeking opportunities to contribute to innovative software projects while growing as a Full-Stack Software Developer.`,
  email: 'chauhansurajkumar988@gmail.com',
  phone: '+91 7318513719',
  github: 'https://github.com/surajwithcode',
  githubUsername: 'surajwithcode',
  linkedin: 'https://linkedin.com/in/suraj-kumar-chauhan-083b03237',
  linkedinUsername: 'suraj-kumar-chauhan-083b03237',
  location: 'Uttar Pradesh, India',
};

export const PROJECTS: Project[] = [
  {
    id: 'online-learning',
    title: 'Online Learning Platform',
    description: 'A comprehensive full-stack platform featuring an advanced admin dashboard for managing products, courses, users, orders, and inventory with custom analytics.',
    longDescription: 'This platform serves as an enterprise-ready educational ecosystem. It features role-based authorization for Instructors and Administrators, dynamic content delivery, and interactive module state tracking.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Recharts'],
    category: 'Full Stack',
    features: [
      'Interactive Admin Dashboard with dynamic sales charts & registration graphs',
      'Inventory management of online curriculums and structural resources',
      'Fully responsive, mobile-first responsive interfaces customized for light modes',
      'Secure token authorization (JWT) and role-based route locking',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/surajwithcode',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'fintrack',
    title: 'FinTrack – Personal Finance Tracker',
    description: 'An expansive application for personal expense tracking, financial health tracking, customizable search query filtering, and smooth checkout flows.',
    longDescription: 'FinTrack empowers users to gain full visibility of their expenditures. Utilizing modular item categorization, search filters, interactive cart actions, and persistent state management, this app brings automated organization to daily finance.',
    tech: ['Java','React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    category: 'Full Stack',
    features: [
      'Flexible transaction filtering with product search and specific categories',
      'Shopping cart simulator with seamless checkout process validation',
      'Cloud deployment model with production environment and secure variables',
      'Custom visual budget limit alerts designed to guide saving goals',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/surajwithcode',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'campus-assistant',
    title: 'Campus Assistant chatbot',
    description: 'An AI-powered natural language chatbot designed to answer student queries, retrieve academic requirements, and maintain role-restricted administrator controls.',
    longDescription: 'Developed to bridge the gap between students and university structures, this application parses queries through custom NLP rules and presents dynamic academic replies. Includes separate student dashboards and secure backdoors.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'NLP Engine'],
    category: 'AI / NLP',
    features: [
      'Natural language question matching for prompt university guidelines',
      'Role-based database control locks for teachers and student access',
      'Rich response cards rendering schedules, deadlines, and directories',
      'Intuitive admin query trainers to enhance conversational accuracy',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/surajwithcode',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'hotel-booking',
    title: 'Hotel Booking Website',
    description: 'An Airbnb/Booking.com-inspired room booking application integrating full search filters, customizable reviews & ratings, and mock payment integrations.',
    longDescription: 'An immersive lodging listing and online booking web application reminiscent of Airbnb. It empowers clients with advanced search criteria filters, rating dials, star metrics, and custom receipt layouts.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Tailwind CSS'],
    category: 'Full Stack',
    features: [
      'Dynamic room search filters matching user dates, locations, and pricing limits',
      'Comprehensive stars review rating interface with customer feedback analytics',
      'Mock Stripe payment billing validations on form checkouts',
      'Interactive room booking management calendar showing live occupancy calendars',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/surajwithcode',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'food-delivery',
    title: 'Food Delivery App',
    description: 'A high-fidelity modern multi-restaurant food delivery application featuring custom responsive shopping carts and simulation checkouts.',
    longDescription: 'A custom frontend and API-backed online food catering experience. Includes clean restaurant directories, cuisine categories, shopping drawers, and localized cache state updates.',
    tech: ['React.js', 'Tailwind CSS', 'Context API', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Full Stack',
    features: [
      'Instant fluid search for food recipes and custom categorizations (Veg, Non-Veg, Sweet)',
      'Highly interactive shopping cart drawer with live state count updates',
      'Visual timeline stepper tracking prep, transit, and delivery times mockups',
      'Secured checkouts with promo coupon codes deductions',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/surajwithcode',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'ecommerce-shopping',
    title: 'E-Commerce Website',
    description: 'A responsive React shopping platform equipped with product item search, query categorizations, local checkout forms, and close-ups inspect layouts.',
    longDescription: 'A dynamic shopping interface built entirely in React.js. Fitted with persistent item storage logs, real-time quantity controls, size/color selectors, and card checkers.',
    tech: ['React.js', 'Tailwind CSS', 'Vite', 'Local Storage', 'Lucide Icons'],
    category: 'Frontend',
    features: [
      'Product sorting matching price tiers, brand labels, and user categories',
      'Localized drawer syncing cart states across multiple browser tabs',
      'Quick-view responsive modals providing product images and dimension specifications',
      'Fully adaptive grid layouts customized beautifully for tablets, phones, and widescreens',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/surajwithcode',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d296e?q=80&w=600&auto=format&fit=crop',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'TypeScript', level: 86 },
      { name: 'React.js', level: 85 },
      { name: 'Tailwind CSS', level: 92 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      {name: 'java', level: 85},
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 82 },
      { name: '.NET / ASP.NET Core', level: 72 },
      { name: 'PHP', level: 70 },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MongoDB', level: 84 },
      { name: 'Mongoose', level: 82 },
      { name: 'SQL / Databases', level: 78 },
    ],
  },
  {
    category: 'Programming',
    skills: [
      { name: 'JavaScript', level: 88 },
      { name: 'TypeScript', level: 86 },
      { name: 'C# / .NET', level: 75 },
      { name: 'Python', level: 75 },
      { name: 'C Language', level: 72 },
    ],
  },
  {
    category: 'Version Control & Collaboration',
    skills: [
      { name: 'Git', level: 88 },
      { name: 'GitHub', level: 90 },
      { name: 'GitHub Actions (CI/CD)', level: 85 },
      { name: 'GitLab', level: 82 },
      { name: 'Azure DevOps', level: 78 },
    ],
  },
  {
    category: 'AI & Machine Learning',
    skills: [
      { name: 'OpenAI GPT APIs', level: 86 },
      { name: 'Google Gemini API', level: 89 },
      { name: 'AI Claude', level: 84 },
      { name: 'Hugging Face Transformers', level: 72 },
      { name: 'LangChain', level: 78 },
      { name: 'AI Agents', level: 80 },
      { name: 'Prompt Engineering', level: 90 },
    ],
  },
  {
    category: 'Authentication & Security',
    skills: [
      { name: 'JWT Authentication', level: 88 },
      { name: 'OAuth 2.0', level: 85 },
    ],
  },
  {
    category: 'Tools & APIs',
    skills: [
      { name: 'Git CLI & Workflows', level: 88 },
      { name: 'GitHub Pages & Releases', level: 86 },
      { name: 'Linux OS', level: 76 },
      { name: 'REST APIs', level: 86 },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Trainee Software Developer',
    company: 'QSpiders Global - Software Training Academy',
    duration: 'January 2026 – Present',
    location: 'Noida, India',
    achievements: [
      'Developed web applications using ASP.NET Core, C#, TypeScript, and SQL Server.',
      'Built responsive user interfaces and integrated REST APIs.',
      'Performed database design, CRUD operations, testing, and debugging.',
      'Collaborated in Agile teams and participated in code reviews.',
    ],
    tech: ['ASP.NET Core', 'C#', 'TypeScript', 'SQL Server', 'REST APIs', 'Agile'],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Web Paint Technologies Pvt. Ltd.',
    duration: 'July 2025 – September 2025',
    location: 'India',
    achievements: [
      'Developed a fully functional Customer Feedback Management System, optimizing customer satisfaction reporting loops.',
      'Designed and engineered high-performance reusable React components styled with utility Tailwind CSS.',
      'Significantly improved UI consistency across web layouts and enriched visual transitions, elevating overall user retention.',
    ],
    tech: ['React.JS', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    role: 'Full-Stack Developer Intern',
    company: 'The Entrepreneurship Network',
    duration: 'January 2024 – May 2024',
    location: 'Delhi, India',
    achievements: [
      'Investigated, debugged, and optimized complex full-stack rendering loops, achieving a noticeable performance improvement on search views.',
      'Maintained solid version cleanliness adhering to standard industry-accepted Git workflows and clean code principles.',
      'Actively collaborated in peer code reviews, integration testing practices, and modular backend structural refactors.',
    ],
    tech: ['MongoDB', 'Express.JS', 'React.JS', 'Node.JS', 'REST APIs', 'Git'],
  },
];

export const ACTIVITIES_ACHIEVEMENTS = [
  'Won 1st Prize in Engineering Days at college for advanced web application exhibition.',
  'Actively participated in multiple college and national hackathons and coding contests.',
  'Led and contributed to collaborative academic and technical training projects.',
  'Participated in algorithm challenges, technical workshops, and events.',
];

export const EDUCATIONS: Education[] = [
  {
    degree: 'B.sc(hons)cs – Bachelor of Science in Computer Science',
    institution: 'Babu Banarasi Das University Lucknow',
    duration: '2021 – 2025',
    details: 'Successfully graduated with a specialization in computer science. Deep competence in algorithmic problem solving, web technologies, and scalable full-stack software engineering.',
  },
  
];
