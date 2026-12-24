export type ProjectCategory = 'Full-Stack' | 'Backend & APIs' | 'AI & ML';

export type ServiceIconName = 'layers' | 'server' | 'shield' | 'sparkles';

export interface SocialLink {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
}

export interface StatItem {
  value: number;
  label: string;
  suffix?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  summary: string;
  image: string;
  techStack: string[];
  highlights: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export interface ServiceItem {
  number: string;
  icon: ServiceIconName;
  title: string;
  description: string;
  tools: string[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  href: string;
}

export const portfolioData = {
  profile: {
    firstName: 'Abdullah',
    lastName: 'Yasin',
    initials: 'AY',
    role: 'Full Stack AI Engineer',
    location: 'Lahore, Pakistan',
    email: 'yasinabdullah5655@gmail.com',
    phone: '03226623029',
    availability: 'Open to new opportunities',
    // Drop a local path or image URL here to swap the portrait photo.
    photoUrl: '/assets/aistudio/Gemini_Generated_Image_lfwr67lfwr67lfwr__1__b63b058f.jpeg' as string,
    // Drop a local PDF path or URL here to update the downloadable resume.
    resumeUrl: '/assets/aistudio/Abdullah_Yasin_Resume__2__5801c0b3.pdf',
    resumeFileName: 'Abdullah_Yasin_Resume.pdf',
    greeting: "Hello, I'm Abdullah",
    headline: 'Full stack engineer building scalable apps, APIs, and AI systems.',
    bio: "I'm a Lahore-based BS Information Technology graduate (2026) from PUCIT with hands-on experience in full-stack development, microservices architecture, and AI/ML integration. I build secure, responsive applications using .NET Core, React, Angular, and FastAPI—focused on clean architecture, role-based access control, and real-time features.",
    primaryTags: [
      '.NET Core',
      'React & Angular',
      'FastAPI',
      'Microservices',
      'AI/ML Integration',
    ],
  },

  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      shortLabel: 'LI',
      href: 'https://linkedin.com/in/abdullah-yasin-20b94b350',
    },
    {
      id: 'github',
      label: 'GitHub',
      shortLabel: 'GH',
      href: 'https://github.com/Abdullah-Yasin215',
    },
    {
      id: 'email',
      label: 'Email',
      shortLabel: 'EM',
      href: 'mailto:yasinabdullah5655@gmail.com',
    },
  ] as SocialLink[],

  stats: [
    { value: 6, label: 'Projects built' },
    { value: 5, label: 'Industry roles' },
    { value: 4, label: 'Years BSc IT study' },
  ] as StatItem[],

  projects: [
    {
      id: 'cashvol',
      title: 'CashVol',
      subtitle: 'Inventory & finance app',
      category: 'Full-Stack',
      summary:
        'Full-stack inventory, billing, and financial reporting app built for small retailers.',
      image: '/src/assets/images/project_cashvol_1798129027482.jpg',
      techStack: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'PostgreSQL (Supabase)',
        'Better Auth',
        'Netlify',
        'GitHub Actions',
      ],
      highlights: [
        'Built product, supplier, and purchase order management with stock tracking by batch, quantity, serial, or IMEI.',
        'Developed sales with partial payments, customer/supplier balances, returns, exchanges, and PDF invoices.',
        'Added expense, cash, and bank tracking, daily close-out, and CSV financial report exports.',
        'Designed reports separating revenue, cash collected, and profit, with margin per sale from purchase cost.',
        'Set up GitHub Actions for type checks, linting, unit tests, dependency audits, and builds.',
      ],
      liveUrl: 'https://cashvol.com',
      liveLabel: 'Visit cashvol.com',
    },
    {
      id: 'mentorhub',
      title: 'MentorHub',
      subtitle: 'Final Year Project',
      category: 'Full-Stack',
      summary:
        'Microservices-based tutor-student learning platform with asynchronous Kafka messaging.',
      image: '/src/assets/images/project_tutorhub_1798129027455.jpg',
      techStack: ['.NET Core', 'FastAPI', 'PostgreSQL', 'Confluent Kafka'],
      highlights: [
        'Developed a tutor-student management system with microservices architecture.',
        'Designed and implemented API calls across multiple services using Confluent Kafka for asynchronous messaging.',
        'Used PostgreSQL for database management and data persistence.',
        'Applied authentication, authorization, and role-based access for secure operations.',
      ],
    },
    {
      id: 'online-shopping-website',
      title: 'Online Shopping Website',
      subtitle: 'Real-time e-commerce',
      category: 'Full-Stack',
      summary:
        'Full-stack storefront featuring separate admin panels, SignalR alerts, and payment integration.',
      image: '/src/assets/images/project_online_shop_1798129028055.jpg',
      techStack: [
        '.NET',
        'ASP.NET Core Identity',
        'Entity Framework',
        'MySQL',
        'SignalR',
        'Bootstrap',
      ],
      highlights: [
        'Developed a full-stack e-commerce platform using ASP.NET Core Identity, Entity Framework, and MySQL, with Dependency Injection and RESTful Web APIs.',
        'Implemented separate User and Admin panels, secure cookie/session management, and SignalR real-time low-stock alerts, add-to-cart notifications, and order tracking.',
        'Built a responsive HTML, CSS, and Bootstrap UI with advanced product filtering and secure payment integration.',
      ],
    },
    {
      id: 'ecommerce-backend-api',
      title: 'E-Commerce Backend API',
      subtitle: 'REST API service',
      category: 'Backend & APIs',
      summary:
        'High-performance FastAPI backend with JWT authentication, RBAC, and SQLAlchemy schema design.',
      image: '/src/assets/images/project_ecommerce_api_1798129029158.jpg',
      techStack: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'JWT'],
      highlights: [
        'Built high-performance REST APIs using FastAPI.',
        'Implemented JWT authentication and role-based authorization.',
        'Designed relational database schema using SQLAlchemy.',
      ],
    },
    {
      id: 'intelligent-resume-screener',
      title: 'Intelligent Resume Screener',
      subtitle: 'AI recruitment platform',
      category: 'AI & ML',
      summary:
        'Microservices screening system combining a .NET backend, Python AI service, and React dashboard.',
      image: '/src/assets/images/project_resume_screener_1798129028118.jpg',
      techStack: ['.NET', 'Python', 'React', 'Microservices', 'AI Integration'],
      highlights: [
        'Built a full-stack, AI-powered recruitment screening system to automate resume evaluation.',
        'Enabled bulk resume uploads with candidate ranking based on skills, experience, and retention indicators.',
        'Designed a microservices architecture integrating a .NET backend with a Python-based AI service.',
        'Developed a responsive React dashboard for real-time job pipeline and candidate management.',
      ],
    },
    {
      id: 'human-activity-recognition',
      title: 'Human Activity Recognition',
      subtitle: 'Sequential ML study',
      category: 'AI & ML',
      summary:
        'Activity classification over WISDM accelerometer time-series comparing RNN, LSTM, and GRU models.',
      image: '/src/assets/images/project_har_1798129027802.jpg',
      techStack: ['Python', 'NumPy', 'Pandas', 'RNN', 'LSTM', 'GRU'],
      highlights: [
        'Built a HAR system using WISDM accelerometer time-series data.',
        'Applied sliding-window preprocessing for sensor streams.',
        'Trained and compared SimpleRNN, LSTM, and GRU models for activity classification.',
        'Showed RNN/LSTM/GRU outperform FCNN on sequential data tasks.',
      ],
    },
  ] as ProjectItem[],

  services: [
    {
      number: '01',
      icon: 'layers',
      title: 'Full-Stack Web Applications',
      description:
        'Responsive frontend interfaces and connected backend services designed for real-world e-commerce, finance, and learning workflows.',
      tools: ['React', 'Angular', 'Next.js', 'TypeScript', 'HTML/CSS', 'Tailwind CSS'],
    },
    {
      number: '02',
      icon: 'server',
      title: 'Backend APIs & Microservices',
      description:
        'RESTful services, clean modular boundaries, and asynchronous event-driven messaging between distributed services.',
      tools: ['ASP.NET Core', 'ASP.NET MVC', 'FastAPI', 'RabbitMQ', 'Confluent Kafka', 'SignalR'],
    },
    {
      number: '03',
      icon: 'shield',
      title: 'Auth, Databases & Clean Architecture',
      description:
        'Relational schema modeling, ORM integrations, JWT authentication, and role-based access control built with dependency injection.',
      tools: [
        'PostgreSQL',
        'MySQL',
        'SQL Server',
        'Entity Framework Core',
        'SQLAlchemy',
        'JWT Authentication',
        'ASP.NET Identity',
      ],
    },
    {
      number: '04',
      icon: 'sparkles',
      title: 'AI Integration & ML Systems',
      description:
        'Connecting Python-based AI services into production dashboards and training sequence models for time-series classification.',
      tools: ['Python', 'NumPy', 'Pandas', 'RNN', 'LSTM', 'GRU', 'Pydantic'],
    },
  ] as ServiceItem[],

  skillGroups: [
    { group: 'Languages', items: ['C#', 'Python', 'C', 'C++', 'JavaScript', 'TypeScript'] },
    { group: 'Frontend', items: ['HTML/CSS', 'React', 'Angular'] },
    { group: 'Backend Frameworks', items: ['ASP.NET Core', 'ASP.NET MVC', 'FastAPI'] },
    { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'SQL Server'] },
    { group: 'ORM & Tools', items: ['Entity Framework Core', 'SQLAlchemy', 'Pydantic'] },
    { group: 'APIs & Auth', items: ['REST APIs', 'JWT Authentication', 'ASP.NET Identity'] },
    { group: 'Messaging & Real-Time', items: ['RabbitMQ', 'Confluent Kafka', 'SignalR'] },
    { group: 'Dev Tools', items: ['Git', 'GitHub', 'Postman', 'Swagger', 'Docker (basic)'] },
    { group: 'Architecture', items: ['Clean Architecture', 'Dependency Injection', 'Microservices'] },
  ] as SkillGroup[],

  experience: [
    {
      role: 'Full Stack AI Engineer',
      company: 'Cache Brains',
      location: 'Lahore, Pakistan',
      period: 'Dec 2026 – Present',
      bullets: [
        'Developed full-stack applications using Angular, React, ASP.NET Core, and FastAPI.',
        'Built and maintained REST APIs, backend services, and database integrations.',
      ],
    },
    {
      role: 'Data Migration Executive',
      company: 'ChatPandas',
      period: 'Jun 2026 – Nov 2026',
      bullets: [
        'Prepared and organized data for migration.',
        'Supported data transfers from source to destination systems.',
      ],
    },
    {
      role: 'Dotnet Core Developer Intern',
      company: 'NKU Technologies',
      location: 'Lahore, Pakistan',
      period: 'Feb 2026 – May 2026',
      bullets: [
        'Developed scalable web applications using .NET Core, ASP.NET Core, and Angular in a microservices-based architecture.',
        'Built RESTful Web APIs with C#, Entity Framework Core, and LINQ, and implemented asynchronous messaging using RabbitMQ.',
        'Created dynamic and responsive user interfaces with Angular, TypeScript, HTML5, and CSS3.',
        'Integrated RabbitMQ for event-driven communication between microservices, enhancing modularity and scalability.',
      ],
    },
    {
      role: 'Content Migration Executive',
      company: 'ChatPandas',
      period: 'Dec 2025 – Feb 2026',
      bullets: [
        'Prepared digital content for transfer as part of migration projects.',
        'Helped transfer and organize content in its new location.',
      ],
    },
    {
      role: 'Core Developer',
      company: 'A+ Code Solutions',
      period: 'Jun 2025 – Sep 2025',
      bullets: [
        'Developed and maintained enterprise web applications using ASP.NET Core and C#.',
        'Built and consumed REST APIs using Entity Framework Core and SQL/MySQL databases.',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: 'BSc Information Technology',
      institution: 'PUCIT',
      location: 'Lahore',
      period: 'December 2022 – June 2026',
    },
  ] as EducationItem[],

  // Sections without resume data remain empty and are automatically hidden along with their menu links.
  testimonials: [] as TestimonialItem[],
  blogPosts: [] as BlogPostItem[],
};
