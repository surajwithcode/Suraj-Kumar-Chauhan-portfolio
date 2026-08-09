export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  category: 'Full Stack' | 'Frontend' | 'AI / NLP' | 'All';
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  location: string;
  achievements: string[];
  tech: string[];
}

export interface Skill {
  name: string;
  level: number; // percentage 1-100 or rating
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  details?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
