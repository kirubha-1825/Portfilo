export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  year: string;
  cgpa?: string;
  details: string[];
  icon: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: {
    name: string;
    level?: string;
    description: string;
    icon: string;
  }[];
}

export interface InternshipItem {
  role: string;
  company: string;
  location: string;
  year: string;
  duration: string;
  summary: string;
  topics: {
    category: string;
    items: string[];
  }[];
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accent: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
