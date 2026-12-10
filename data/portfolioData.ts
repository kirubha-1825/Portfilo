import { EducationItem, SkillCategory, InternshipItem, InterestItem } from '../types';

export const PERSONAL_INFO = {
  name: "Kirubhakaran P",
  shortName: "Kirubha",
  role: "Aspiring Software Developer",
  status: "BCA Student @ Muthayammal College",
  tagline: "Building scalable applications with a strong foundation in problem-solving and software engineering principles.",
  heroDescription: "Strong foundation in problem-solving and full-stack development, eager to contribute to innovative software development teams by building scalable applications.",
  aboutHeadline: "Building. Learning. Improving.",
  aboutBio: "I am a passionate BCA student with a deep interest in software development, problem-solving, and web technologies. With hands-on foundation in Java, Python, and modern web stack, alongside cloud computing exposure, I focus on writing clean, efficient code and continually mastering emerging technologies.",
  email: "vickykirubha@gmail.com",
  phone: "+91-7695992593",
  location: "Salem, Tamil Nadu, India",
  linkedin: "https://www.linkedin.com/in/kirubhakaran-p-b99521394/",
  github: "https://github.com/kirubha-1825",
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "bca",
    degree: "Bachelor of Computer Applications — Pursuing",
    institution: "Muthayammal College of Arts and Science Autonomous",
    location: "Rasipuram, Tamil Nadu",
    year: "Currently Pursuing",
    cgpa: "6.21",
    details: [
      "Focused on core computer science fundamentals, data structures, and object-oriented programming.",
      "Hands-on web development coursework and logic building through algorithmic practice.",
      "Active participation in technical learning sessions and practical lab coursework."
    ],
    icon: "GraduationCap"
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Tagore Matric Higher Secondary School",
    location: "Salem, Tamil Nadu",
    year: "2024",
    details: [
      "Completed Higher Secondary Certificate with focus on core academic excellence and mathematics.",
      "Developed early foundational interest in computer fundamentals and logical reasoning."
    ],
    icon: "Award"
  },
  {
    id: "sslc",
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Tagore Matric Higher Secondary School",
    location: "Salem, Tamil Nadu",
    year: "2022",
    details: [
      "Completed Secondary School education with strong mathematical and science foundation.",
      "Participated in school academic activities and technology events."
    ],
    icon: "BookOpen"
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    skills: [
      {
        name: "Java",
        level: "Core Foundation",
        description: "Object-oriented programming, control structures, classes, methods, and logic development.",
        icon: "Code2"
      },
      {
        name: "Python",
        level: "Core Foundation",
        description: "Data types, loops, arrays, functional programming basics, and scripting.",
        icon: "Terminal"
      }
    ]
  },
  {
    id: "web",
    title: "Web Technologies",
    skills: [
      {
        name: "HTML",
        level: "Proficient",
        description: "Semantic document structure, web standards, accessible layouts, and element tagging.",
        icon: "Globe"
      },
      {
        name: "CSS",
        level: "Proficient",
        description: "Modern layout styling, flexbox, grid, responsive design, and CSS visual effects.",
        icon: "Palette"
      }
    ]
  },
  {
    id: "tools",
    title: "Tools & Productivity",
    skills: [
      {
        name: "Microsoft Office",
        level: "Productivity",
        description: "Comprehensive office suite usage for documentation, analysis, and presentation.",
        icon: "Briefcase"
      },
      {
        name: "Excel",
        level: "Data & Analysis",
        description: "Data organization, spreadsheet formulas, structured formatting, and data tracking.",
        icon: "Table"
      },
      {
        name: "Word",
        level: "Documentation",
        description: "Technical document creation, formatting, reports, and professional summaries.",
        icon: "FileText"
      },
      {
        name: "PowerPoint",
        level: "Presentation",
        description: "Visual slide design, technical presentations, and project walkthroughs.",
        icon: "Presentation"
      }
    ]
  },
  {
    id: "soft",
    title: "Soft Skills",
    skills: [
      {
        name: "Quick Learner",
        level: "Core Trait",
        description: "Rapidly grasping new programming languages, frameworks, tools, and developer workflows.",
        icon: "Zap"
      },
      {
        name: "Problem Solving",
        level: "Core Trait",
        description: "Analytical thinking, step-by-step logic design, and debugging code efficiency.",
        icon: "Brain"
      }
    ]
  }
];

export const INTERNSHIP_DATA: InternshipItem = {
  role: "Cloud Computing and DevOps Intern",
  company: "Optimus Technocrates Pvt. Ltd.",
  location: "Salem, Tamil Nadu",
  year: "2026",
  duration: "15-Day Intensive Internship",
  summary: "Gained practical insights into cloud architecture, server provisioning, virtualized networking, and DevOps delivery workflows during an intensive industry internship.",
  topics: [
    {
      category: "Cloud Infrastructure Fundamentals",
      items: [
        "Cloud Computing Architecture & Service Models",
        "Virtual Machines (VM) Provisioning & Management",
        "Cloud Storage Systems & Data Lifecycle",
        "Virtualized Networking, Subnets & Gateways",
        "Cloud Deployment Strategies"
      ]
    },
    {
      category: "Software & Systems Foundation",
      items: [
        "Core Data Types & Memory Allocation Concepts",
        "Control Structures & Algorithmic Logic",
        "Arrays & Structural Data Handling",
        "Deployment & Infrastructure Operations Management"
      ]
    }
  ]
};

export const INTERESTS_DATA: InterestItem[] = [
  {
    id: "frameworks",
    title: "Learning New Frameworks",
    description: "Exploring modern software development frameworks and expanding my tech stack.",
    iconName: "Layers",
    accent: "from-blue-500/20 to-indigo-500/10"
  },
  {
    id: "databases",
    title: "Practicing Database Management",
    description: "Mastering database queries, relational data structures, and efficient data storage.",
    iconName: "Database",
    accent: "from-emerald-500/20 to-teal-500/10"
  },
  {
    id: "logic",
    title: "Designing Project Logic",
    description: "Crafting structured logic and clean backend/frontend workflows for personal projects.",
    iconName: "Cpu",
    accent: "from-purple-500/20 to-pink-500/10"
  },
  {
    id: "academic",
    title: "Applying Academic Concepts",
    description: "Translating theoretical computer science fundamentals into practical web applications.",
    iconName: "Sparkles",
    accent: "from-amber-500/20 to-orange-500/10"
  }
];
