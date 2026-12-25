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
    'Full Stack Python Developer with an 8-month intensive specialization from TryCatch Classes (Borivali), a Diploma in Information Technology from Government Polytechnic, Mumbai (May 2025), and currently pursuing a BCA (Distance Learning) at Thakur Shyamnarayan Engineering College. Experienced in deploying live production applications on GCP (Cloud Run, Cloud SQL) and AWS (EC2) using Docker, while leveraging AI-assisted workflows (Gemini, Claude, Antigravity) for rapid, high-quality product delivery.',
  highlights: [
    { label: 'Cloud Deployments', value: 'GCP Cloud Run · AWS EC2' },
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
    tagline: 'Cloud-native studio & class booking platform on GCP',
    liveUrl: 'https://yoga-connect-ochre.vercel.app/',
    category: 'Vercel & Cloud SQL · Production',
    filterTags: ['React', 'Django / DRF', 'Cloud (GCP / AWS)', 'Razorpay'],
    tech: ['React', 'Django REST Framework', 'MySQL', 'Razorpay', 'Docker', 'Vercel'],
    summary:
      'End-to-end yoga studio booking platform enabling students to discover sessions, book seats in real time, pay via Razorpay, and receive automated refunds, paired with a dedicated React Admin Dashboard.',
    highlights: [
      'Cloud-native booking platform deployed on Google Cloud Run & Cloud SQL',
      'JWT authentication with Student/Admin Role-Based Access Control (RBAC)',
      'Razorpay payments & automated refund handling',
      'Real-time seat tracking & dedicated React Admin Dashboard',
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
      'Multi-vendor gaming cafe booking platform deployed on AWS EC2',
      'Live PC/PS5 slot booking with real-time station availability',
      'Per-venue Razorpay payment routing & Google OAuth',
      'Role-based Owner & Admin portals for multi-venue management',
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
      'Tournament management system with RBAC admin dashboard',
      'Class-Based Views (CBV) and DRF Serializers architecture',
      'Session/cookie-based Django authentication',
      'Responsive Material UI (MUI) interface',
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
      'JWT auth with bcrypt hashing & rate limiting',
      'DECIMAL precision with composite-index & GROUP BY query optimization',
      'Interactive Recharts analytics dashboard',
      'Automated Pytest suite & GitHub Actions CI/CD pipeline',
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
        'UI/UX strategies, gameplay mechanics (Godot, Unity, Unreal), external API integration, and cross-platform builds.',
    },
    {
      title: 'Industry Project Contributor',
      organization: 'DevionX Technologies',
      period: 'Nov 2024',
      description: 'Academic industry project "The Samay Panchang".',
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
