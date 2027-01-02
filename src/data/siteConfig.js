export const siteConfig = {
  name: 'Joseph Maina',
  title: 'Backend-focused full-stack developer',
  location: 'Eldoret, Kenya',
  heroDescription:
    'I design relational data models, build REST APIs with Node.js and Express, and ship React frontends to match. I care most about the parts users never see: schemas, error handling, and server logic that stays predictable.',
  availability: 'Open to junior roles & freelance',
  aboutIntro:
    'I’m a recent graduate who likes figuring out how complex systems fit together under the hood. I work across the full stack and build clean, responsive frontends when a project needs them, but my real comfort zone is the backend.\n\nWhether I’m designing a multi-table relational schema, building a versioned REST API, or wiring up an M-Pesa integration, I aim for software that is predictable, secure, and easy to maintain. Get the data model and error handling right, and everything on top gets simpler to build.',
  skillsIntro:
    'Tools I reach for, grouped by where they show up in the work. The first two groups are backed by public code.',
  projectsIntro:
    'Selected builds that show how I turn messy workflows into usable, maintainable software.',
  contactIntro:
    'Have a project in mind or want to discuss potential opportunities? Feel free to reach out!',
  principlesIntro:
    'Three habits that shape how I build, visible across the projects above.',
  principles: [
    {
      title: 'Schema first',
      description:
        'I start with the data model: what a record is, who owns it, and what has to stay true. In Edu Link every row is scoped to a school; in Expense Tracker money is stored as integer minor units. Get the schema right and the API and UI follow from it.',
    },
    {
      title: 'Tests on the risky paths',
      description:
        'Auth, payments, and anything that moves money get covered first. 148 server tests back Edu Link and 47 back Expense Tracker, spanning timetable rules, Excel imports, token rotation, and access control.',
    },
    {
      title: 'Predictable errors',
      description:
        'Validate at the boundary, return one error shape, and set explicit limits: Zod on every input, ownership checks on every delete, tiered rate limits, and pagination capped at 100 rows.',
    },
  ],
  // Set to a file in /public (e.g. '/profile.jpg') once the photo is ready.
  photoUrl: '/profile.jpg',
  // Set to '/resume.pdf' once the CV is in /public.
  resumeUrl: '',
  githubUrl: 'https://github.com/HIM-coder001',
  linkedinUrl: 'https://www.linkedin.com/in/joseph-maina-dev',
  email: 'josekamaemaina2005@gmail.com',
  socialLinks: [
    { label: 'Email', href: 'mailto:josekamaemaina2005@gmail.com', icon: 'email' },
    { label: 'GitHub', href: 'https://github.com/HIM-coder001', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joseph-maina-dev', icon: 'linkedin' },
  ],
};
