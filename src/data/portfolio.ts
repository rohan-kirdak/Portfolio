export interface ProjectItem {
  id: number
  title: string
  subtitle: string
  description: string
  features: string[]
  tech: string[]
  image: string
  github?: string
  live?: string
  featured: boolean
}

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'HireWave',
    subtitle: 'Recruitment & Hiring Platform',
    description:
      'Full-stack recruitment platform connecting candidates with verified hiring partners, with role-based dashboards for candidates, recruiters, and admins.',
    features: [
      'JWT Auth & Role-Based Dashboards',
      'AI Job Matching & Application Tracking',
      'Stripe Payments & Cloudinary Uploads',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS', 'Stripe', 'Cloudinary', 'Socket.IO'],
    image: '/projects/hirewave.png',
    github: 'https://github.com/rohan-kirdak/HireWave',
    live: 'https://hire-wave-gamma.vercel.app',
    featured: true,
  },
  {
    id: 2,
    title: 'HireMind AI',
    subtitle: 'AI Career & Job Platform',
    description:
      'Multi-agent career and job application platform that parses resumes, matches candidates against 1,700+ jobs across 15 domains using a deterministic matching engine, and tracks applications end to end.',
    features: [
      '4 specialised AI agents',
      'Deterministic job matching engine',
      'Resume parsing and analysis',
      'Application tracking',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB Atlas', 'GridFS', 'JWT', 'Gemini API'],
    image: '/projects/hiremind-ai.png',
    github: 'https://github.com/rohan-kirdak/hiremind-ai',
    live: 'https://hiremind-ai-ruddy.vercel.app',
    featured: true,
  },
  {
    id: 3,
    title: 'StartUp Sensei',
    subtitle: 'AI Startup Mentorship Platform',
    description:
      'Interactive AI startup mentorship portal engineered to guide aspiring founders through business strategy, ideation validation, and step-by-step execution.',
    features: [
      'Real-time AI Chat (Socket.IO)',
      'Automated Startup Roadmap Generator',
      'Independent Solo Full-Stack Build',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'OpenAI API', 'Tailwind CSS'],
    image: '/projects/startup-sensei.png',
    github: 'https://github.com/rohan-kirdak/Startup-sensei-main',
    live: 'https://startup-sensei-main.vercel.app',
    featured: false,
  },
  {
    id: 4,
    title: 'ProjectHub',
    subtitle: 'Student Project Marketplace',
    description:
      'Academic project marketplace allowing computer science students to browse, purchase, and distribute verified course projects securely.',
    features: [
      'Student Academic Project Marketplace',
      'Razorpay Payments & File Downloads',
      'MySQL-Backed MVC Architecture',
    ],
    tech: ['Node.js', 'Express.js', 'EJS', 'MySQL', 'Razorpay', 'Tailwind CSS'],
    image: '/projects/projecthub.png',
    github: 'https://github.com/rohan-kirdak/ProjectHub',
    live: 'https://project-hub.vercel.app',
    featured: false,
  },
  {
    id: 5,
    title: 'ShopKart',
    subtitle: 'MERN E-Commerce Platform',
    description:
      'Feature-rich MERN e-commerce application designed for seamless customer shopping, product discovery, and efficient order fulfillment.',
    features: [
      'Razorpay Payment Gateway Integration',
      'Persistent Shopping Cart & Inventory Controls',
      'Protected Admin Dashboard',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Tailwind CSS'],
    image: '/projects/shopkart.png',
    github: 'https://github.com/rohan-kirdak/Shop-kart',
    live: 'https://shop-kart-eight-flax.vercel.app',
    featured: false,
  },
  {
    id: 6,
    title: 'Spam Classifier API',
    subtitle: 'Machine Learning REST API',
    description:
      'Machine learning REST API that detects spam SMS messages. Compares Logistic Regression and Naive Bayes on TF-IDF features and serves the best model through FastAPI.',
    features: [
      '98.5% accuracy with Naive Bayes',
      'Spam F1 score of 0.94',
      'Trained on 5,169 deduplicated messages',
      'REST API for real-time predictions',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'TF-IDF', 'FastAPI'],
    image: '',
    github: 'https://github.com/rohan-kirdak/text-classifier',
    featured: false,
  },
  {
    id: 7,
    title: 'Employee Management System',
    subtitle: 'Flutter Mobile App',
    description:
      'Flutter mobile app for managing employees, with authentication, attendance tracking, leave requests and a dashboard, backed by Firebase.',
    features: [
      'Employee profiles',
      'Firebase authentication',
      'Attendance tracking',
      'Leave requests',
      'Dashboard',
    ],
    tech: ['Flutter', 'Dart', 'Firebase'],
    image: '',
    github: 'https://github.com/rohan-kirdak/Employee-Management-System',
    featured: false,
  },
]

export const skills: Record<string, string[]> = {
  Frontend: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'],
  Backend: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Socket.IO', 'Python', 'FastAPI'],
  Database: ['MongoDB', 'MySQL', 'PostgreSQL', 'Mongoose'],
  'Cloud & DevOps': ['AWS', 'Vercel', 'Docker', 'GitHub Actions'],
  'AI & ML': ['Gemini API', 'OpenAI API', 'Scikit-learn', 'Pandas'],
  'Tools & CS': ['Git', 'GitHub', 'Postman', 'DSA', 'OOP', 'System Design'],
}

export const experience = [
  {
    company: 'ScaleFull Technologies, Pune',
    position: 'Intern Software Engineer',
    duration: 'Jan 2026 – Jul 2026',
    description:
      'Collaborating with the core development team to build, optimize, and maintain production-ready web products and scalable backend services.',
    type: 'Internship',
    icon: '💻',
  },
  {
    company: 'Kanak Digifex NextGen Pvt. Ltd.',
    position: 'Junior Web Developer',
    duration: 'Feb 2025 – Mar 2025',
    description:
      'Built server-side rendered applications using Node.js, Express.js, EJS, and MySQL. Developed backend controllers and database queries.',
    type: 'Experience',
    icon: '⚡',
  },
  {
    company: 'Cloud Infotech',
    position: 'Web Development Intern',
    duration: 'Jan 2025 – Feb 2025',
    description:
      'Developed responsive React.js interfaces and integrated REST APIs into MERN stack applications.',
    type: 'Internship',
    icon: '🚀',
  },
  {
    company: 'Kiran Academy (Full Stack, Python) | Java By Kiran (Java)',
    position: 'Trainee',
    duration: '2026',
    description:
      'Hands-on training in Full Stack Development with Python, Java and placement preparation.',
    type: 'Training',
    icon: '💼',
  },
]

export const education = {
  degree: 'Bachelor of Engineering (Computer Engineering) Honours with specialization in AIML',
  college: 'Shri Chhatrapati Shivaji Maharaj College of Engineering, Nepti, Ahilyanagar',
  university: 'Savitribai Phule Pune University (SPPU)',
  duration: '2022 – 2026',
  cgpa: '7.98/10',
  finalCgpa: '8.93/10',
  hsc: 'HSC — 83% | 2022',
  ssc: 'SSC — 94.80% | 2020',
}

export const leadership = [
  {
    id: 1,
    title: 'Technical Club President',
    organization: 'CSMCOE Technical Student Association',
    description:
      'Organized and coordinated technical events and managed student participation in technical activities.',
    icon: '👑',
  },
  {
    id: 2,
    title: 'Google Student Ambassador',
    organization: 'GSA 2026 · Google Developer Community',
    description:
      'Promoted technical initiatives and organized student-focused technology activities and events.',
    icon: '🌐',
  },
]

export const profileInfo = {
  name: 'Rohan Kirdak',
  title: 'Full Stack Developer · AI/ML Enthusiast · Cloud & DevOps',
  headlinePrefix: 'Building Digital Experiences at the Intersection of',
  headlineAccent: 'Code & Intelligence.',
  badge: 'Open to Full Stack / Software Developer roles',
  bio: 'I build scalable web applications and intelligent digital products using modern technologies, AI, and cloud infrastructure.',
  aboutIntro:
    "I'm a Bachelor of Engineering (Computer Engineering) Honours graduate with specialization in AIML. I build scalable full-stack web applications with the MERN stack, AI-powered features and AWS, and I enjoy clean backends, responsive interfaces and real-time products.",
  highlights: [
    { title: 'Full Stack Development', desc: 'MERN ecosystem' },
    { title: 'AI-Powered Applications', desc: 'Gemini API & ML models' },
    { title: 'Cloud & Scalable Systems', desc: 'AWS, robust backends' },
  ],
  focusAreas: [
    'Full Stack Development',
    'MERN Stack',
    'AI-Powered Applications',
    'Backend & API Development',
    'AWS & Cloud',
  ],
  footerBio:
    'Full Stack Developer building scalable, AI-powered web applications with MERN and AWS.',
  contactHeading: "Let's build something impactful.",
  contactSubtitle:
    'Open to software development opportunities, collaborations, and interesting technical projects.',
  email: 'rohankirdak8756@gmail.com',
  github: 'https://github.com/rohan-kirdak',
  linkedin: 'https://www.linkedin.com/in/rohan-kirdak-240810254',
  resumeUrl: '/resume.pdf',
}
