export const PERSONAL_INFO = {
  fullName: 'Aman Krishnachandra Pal',
  shortName: 'Aman Pal',
  initials: 'AP',
  role: 'Full Stack Python Developer | React, Django REST Framework & FastAPI',
  headline: 'Building Scalable Cloud-Native Web Apps with Python, Django, FastAPI & React',
  location: 'Nalasopara, Maharashtra, India',
  timezone: 'Asia/Kolkata',
  email: 'amanpal2241@gmail.com',
  phone: '+91-9730015569',
  phoneRaw: '919730015569',
  linkedin: 'https://www.linkedin.com/in/amanpalofficial/',
  github: 'https://github.com/apdvlp',
  githubUsername: 'apdvlp',
  availability: 'Open to Work · Full-Stack / Python / React Roles',
  about:
    'Full Stack Python Developer with an 8-month intensive specialization from TryCatch Classes, a Diploma in Information Technology from Government Polytechnic, Mumbai (May 2025), and currently pursuing a BCA (Distance Learning). Proven experience building and deploying live production web applications on GCP (Cloud Run, Cloud SQL), AWS (EC2), and Vercel using Python, Django REST Framework, FastAPI, React, MySQL, and Docker, while leveraging AI-assisted workflows (Gemini, Claude, ChatGPT, Antigravity) for rapid product delivery.',
  highlights: [
    { label: 'Cloud & Hosting', value: 'GCP · AWS EC2 · Vercel' },
    { label: 'Primary Stack', value: 'Python · DRF · FastAPI · React' },
    { label: 'Training', value: '8-Month Intensive Specialization' },
  ],
};

export const TECH_STACK = [
  {
    category: 'Backend & APIs',
    iconKey: 'server',
    items: [
      'Python',
      'Django',
      'Django REST Framework (DRF)',
      'FastAPI',
      'SQLAlchemy',
      'RESTful APIs',
      'CBV',
      'ORM',
    ],
  },
  {
    category: 'Frontend',
    iconKey: 'layout',
    items: [
      'React',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Material UI (MUI)',
      'HTML5',
      'CSS3',
      'Recharts',
      'UI/UX Strategies',
    ],
  },
  {
    category: 'Database & Cloud/DevOps',
    iconKey: 'cloud',
    items: [
      'MySQL',
      'SQLite',
      'Google Cloud Platform (Cloud Run, Cloud SQL)',
      'AWS EC2',
      'Vercel',
      'Docker',
      'Docker Compose',
      'GitHub Actions CI',
    ],
  },
  {
    category: 'Auth, Testing & AI Tools',
    iconKey: 'shield',
    items: [
      'JWT / OAuth / Session Auth',
      'RBAC',
      'Razorpay API',
      'Pytest',
      'Git',
      'GitHub',
      'AI-Assisted Development (Gemini, Claude, ChatGPT, Antigravity)',
    ],
  },
];

export const PROJECT_FILTERS = ['All', 'React', 'Django / DRF', 'FastAPI', 'Cloud (GCP / AWS)', 'Razorpay'];

export const PROJECTS = [
  {
    id: 'yogaconnect',
    title: 'YogaConnect – Yoga Studio Booking Platform',
    tagline: 'Cloud-native studio & class booking platform on Vercel & Cloud SQL',
    liveUrl: 'https://yoga-connect-ochre.vercel.app/',
    category: 'Vercel & Cloud SQL · Production',
    filterTags: ['React', 'Django / DRF', 'Cloud (GCP / AWS)', 'Razorpay'],
    tech: ['React', 'Django REST Framework', 'MySQL', 'Razorpay', 'Docker', 'Vercel'],
    summary:
      'Cloud-native yoga booking platform deployed on Vercel and Cloud SQL (MySQL) using Docker, featuring JWT RBAC (Student/Admin), real-time seat tracking, Razorpay payments & refunds, and a dedicated React Admin Dashboard.',
    highlights: [
      'Built and deployed a cloud-native yoga booking platform on Vercel and Cloud SQL (MySQL) using Docker',
      'Implemented JWT authentication with role-based access control (Student/Admin) and real-time seat tracking',
      'Integrated Razorpay payment & refund workflows, a dedicated React Admin Dashboard, and a mobile-first UI',
    ],
  },
  {
    id: 'garf',
    title: 'GARF – Gaming Cafe Booking Platform',
    tagline: 'Multi-vendor PC & PS5 gaming slot marketplace on AWS EC2',
    liveUrl: 'https://garf.website',
    category: 'AWS EC2 · Production',
    filterTags: ['React', 'Django / DRF', 'Cloud (GCP / AWS)', 'Razorpay'],
    tech: ['React', 'Django REST Framework', 'MySQL', 'Razorpay', 'AWS EC2'],
    summary:
      'Multi-vendor gaming cafe booking platform deployed on AWS EC2 supporting live PC/PS5 slot reservations, per-venue Razorpay payment routing, Google OAuth sign-in, and separate Owner & Admin portals.',
    highlights: [
      'Built and deployed a full-stack multi-vendor gaming cafe booking platform on AWS EC2 with MySQL and DRF',
      'Engineered live PC/PS5 slot booking and per-venue Razorpay payment routing for multi-vendor transactions',
      'Integrated Google OAuth authentication alongside role-based Owner & Admin portals for venue management',
    ],
  },
  {
    id: 'chesshub',
    title: 'ChessHub – Tournament Booking Platform',
    tagline: 'Chess tournament registration & RBAC management system',
    liveUrl: null,
    category: 'Django & Material UI',
    filterTags: ['React', 'Django / DRF'],
    tech: ['React', 'Django', 'DRF', 'Material UI'],
    summary:
      'Tournament management and booking platform built with Django Class-Based Views (CBV), DRF Serializers, session/cookie Django authentication, and a responsive Material UI frontend.',
    highlights: [
      'Developed a tournament management system featuring an admin dashboard with role-based access control and CBV architecture',
      'Designed secure RESTful APIs using DRF Serializers and implemented session/cookie-based Django Auth',
      'Built a responsive, interactive UI using React and Material UI to optimize the tournament booking lifecycle',
    ],
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker – Personal Finance & Analytics App',
    tagline: 'FastAPI & Recharts finance tracker with CI/CD & Pytest',
    liveUrl: null,
    category: 'FastAPI · Full Stack',
    filterTags: ['React', 'FastAPI'],
    tech: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'MySQL/SQLite',
      'React',
      'Tailwind CSS',
      'Recharts',
      'Docker',
      'Pytest',
      'GitHub Actions',
    ],
    summary:
      'Full-stack personal finance and analytics application (accelerated via Antigravity) featuring bcrypt JWT auth with rate limiting, DECIMAL precision accounting, optimized SQL queries, and automated CI/CD.',
    highlights: [
      'Built a full-stack personal finance app (accelerated via Antigravity) with JWT auth (bcrypt, rate limiting), per-user isolation, and DECIMAL precision',
      'Optimized reporting queries using composite indexes and GROUP BY aggregations with interactive Recharts analytics',
      'Implemented automated Pytest API test suites, containerized with Docker Compose, and automated via GitHub Actions',
    ],
  },
];

export const TIMELINE = {
  experience: [
    {
      title: 'Junior Game Developer (Intern)',
      organization: 'Bellaluna Gaming Studio Pvt. Ltd., Mumbai',
      period: 'Feb 2025 – Jul 2025',
      description:
        'Developed UI/UX strategies, assisted with gameplay mechanics (Godot, Unity, Unreal), integrated external APIs, and packaged cross-platform builds.',
    },
    {
      title: 'Industry Project Contributor',
      organization: 'DevionX Technologies',
      period: 'Nov 2024',
      description:
        'Completed the academic industry project "The Samay Panchang" under industry expert mentorship.',
    },
  ],
  education: [
    {
      title: 'Bachelor of Computer Applications (BCA)',
      organization: 'Thakur Shyamnarayan Engineering College',
      period: 'Distance Learning · Pursuing',
      description:
        'Pursuing undergraduate degree in Computer Applications alongside production full-stack development.',
    },
    {
      title: 'Diploma in Information Technology (IT)',
      organization: 'Government Polytechnic, Mumbai',
      period: 'Completed May 2025',
      description:
        'Core foundations in software engineering, database systems, networking, and web development.',
    },
  ],
  certifications: [
    {
      title: 'Full Stack Python Developer Specialization (8-Month Intensive)',
      organization: 'TryCatch Classes, Borivali',
      period: 'Specialization',
      description:
        '8-month intensive training covering Python, Django, Django REST Framework, React, MySQL, and deployment.',
    },
    {
      title: 'Internship Completion Certificate (Junior Game Developer)',
      organization: 'Bellaluna Gaming Studio Pvt. Ltd.',
      period: 'Jun 2025',
      description:
        'Completed internship in gameplay engineering, UI/UX implementation, and cross-platform builds.',
    },
    {
      title: 'Industry Project Completion Certificate ("The Samay Panchang")',
      organization: 'DevionX Technologies',
      period: 'Nov 2024',
      description: 'Recognized for industry project contribution and delivery.',
    },
  ],
};
