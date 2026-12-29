export const projects = [
  {
    id: 'edulink',
    title: 'Edu Link',
    category: 'School management system',
    type: 'Full-stack build',
    discipline: 'fullstack',
    description:
      'A multi-school CBC platform connecting admins, teachers, parents, and students with learner records, assessments, report cards, fees, and timetables in one place.',
    highlight: 'CBC assessments & M-Pesa fees',
    outcome:
      'Runs day-to-day school operations for admins, teachers, parents, and students, covering attendance, CBC assessments, report cards, NEMIS exports, fees, and timetable publishing.',
    role: 'Full-stack build across the React client and a versioned Express API: multi-school data model with Prisma and MySQL, JWT role-based access for four roles, CBC assessments and report cards, M-Pesa fee payments, and a conflict-aware timetable generator.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'Prisma'],
    imageUrl: '/projects/edulink.webp',
    imageFit: 'contain',
    repoUrl: 'https://github.com/HIM-coder001/CBC-BASED-SCHOOL-MANAGEMENT-SYSTEM',
    liveUrl: 'https://edulink-tan.vercel.app/',
  },
  {
    id: 'imagify',
    title: 'Imagify',
    category: 'AI image generator',
    type: 'Full-stack build',
    discipline: 'fullstack',
    description:
      'Generates images from text prompts with Clipdrop, saves results to a personal gallery, and supports credit purchases through M-Pesa.',
    highlight: 'M-Pesa STK push payments',
    outcome:
      'Brings image generation, a personal gallery, and M-Pesa credit purchases together in one responsive app.',
    role: 'Full-stack implementation across the client, authenticated image generation, gallery, credits, and M-Pesa STK push.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: '/projects/imagify.webp',
    repoUrl: 'https://github.com/HIM-coder001/IMAGIFY',
    liveUrl: 'https://imgfy.vercel.app/',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    category: 'Personal finance tracker',
    type: 'Full-stack build',
    discipline: 'fullstack',
    description:
      'A personal finance tracker for logging income and expenses, reviewing trends with interactive charts, and exporting transaction records to Excel.',
    highlight: 'Interactive charts & Excel export',
    outcome:
      'Brings income, spending insights, transaction management, and Excel exports together in one dashboard.',
    role: 'Built the full-stack finance tracker across authentication, transaction management, dashboard visualizations, and data exports.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: '/projects/expense-tracker.webp',
    repoUrl: 'https://github.com/HIM-coder001/expense-tracker',
    liveUrl: 'https://expense-tracker-two-ochre-28.vercel.app/',
  },
  {
    id: 'movie-app',
    title: 'Movie Discovery App',
    category: 'Movie discovery',
    type: 'Frontend build',
    discipline: 'frontend',
    description:
      'A movie discovery platform powered by the TMDB API with trending charts, genre filtering, and search, all in a clean, fast UI.',
    highlight: 'Live TMDB search & genre filters',
    outcome:
      'Delivers a smooth browsing experience where users can find trending films, filter by genre, and search any title without page reloads.',
    role: 'Full frontend build: API integration, search logic, genre filtering, trending section, and responsive UI',
    stack: ['React', 'Tailwind CSS', 'TMDB API'],
    imageUrl: '/projects/movie-app.webp',
    repoUrl: '',
    liveUrl: 'https://movie-application-xi-drab.vercel.app/',
  },
  {
    id: 'educity-university-website',
    title: 'Educity University Website',
    category: 'University website',
    type: 'Frontend build',
    discipline: 'frontend',
    description:
      'Responsive university website presenting academic programs, campus life, student testimonials, and an inquiry form.',
    highlight: 'Programs, testimonials & inquiry form',
    outcome:
      'Brings essential university information together in an engaging, responsive experience for prospective students.',
    role: 'React frontend, responsive page sections, smooth navigation, and student inquiry form.',
    stack: ['React', 'CSS3'],
    imageUrl: '/projects/educity.webp',
    repoUrl: 'https://github.com/HIM-coder001/EDUCITY--University-Website',
    liveUrl: 'https://educity-university-website.vercel.app/',
  },
];

export const disciplineMeta = {
  frontend: { label: 'Frontend', accent: 'frontend' },
  fullstack: { label: 'Full-stack', accent: 'fullstack' },
};
