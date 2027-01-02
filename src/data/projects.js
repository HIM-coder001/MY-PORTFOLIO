export const projects = [
  {
    id: 'edulink',
    title: 'Edu Link',
    category: 'School management system',
    type: 'Full-stack build',
    discipline: 'fullstack',
    description:
      'A multi-school CBC platform for admin, teacher, parent, and student accounts, covering learner records, assessments, report cards, fees, and timetables.',
    highlight: 'CBC assessments & M-Pesa fees',
    metric: '148 server tests',
    context:
      'CBC schools track attendance, assessments, report cards, NEMIS returns, and fee collection across separate spreadsheets and paper. Edu Link replaces that with one system where every school has an isolated workspace, its own subscription plan, and role-based logins for admins, teachers, students, and parents.',
    architecture: [
      { label: 'React client', detail: 'Role-based views for admin, teacher, parent, and student' },
      { label: 'Express API', detail: 'v1 REST, JWT auth, rotating refresh cookies' },
      { label: 'Prisma + MySQL', detail: '57 models, every row scoped to a school' },
      { label: 'Services', detail: 'Daraja STK push, PDFKit report cards, NEMIS exports' },
    ],
    built: [
      'Multi-tenant data model: a 57-model Prisma schema on MySQL where every record is scoped to a school, with subscription plans (Msingi, Shule, Taasisi) that gate features per school.',
      'Auth for the full role set: JWT access tokens, hashed refresh tokens in HttpOnly cookies that rotate on every refresh and revoke all sessions on reuse, and a platform admin layer above school accounts.',
      'CBC assessments and report cards: scores recorded against KJSEA performance levels from EE1 to BE2, with single and bulk report card generation to PDF using PDFKit.',
      'Constraint-based timetable generator: checks teacher qualifications, availability, daily and weekly period limits, double lessons, and class, teacher, and room clashes. Runs as a background job with progress tracking, and admins can edit drafts, compare and publish versions, manage substitutions, and export to CSV.',
      'M-Pesa fee payments: Daraja STK push initiated by admins or parents, HMAC-SHA256 signature checks on callbacks, paybill callback handling, fee structures, invoices, and PDF receipts.',
      'Bulk data paths: Excel imports for students, teachers, classes, and parents from generated templates, NEMIS student and teacher exports, and a v1 REST API of over 200 route handlers documented with a Postman collection.',
    ],
    outcome:
      'Covers the school day end to end, from admissions and attendance to report cards, fees, and published timetables. Backed by 148 server tests across 15 files; CI runs them with Prisma schema validation, client lint, and the production build on every push.',
    next: 'Move timetable generation onto a durable job queue and add browser tests around the M-Pesa callback flow.',
    proof: [
      { label: 'Test suite (15 files)', href: 'https://github.com/HIM-coder001/CBC-BASED-SCHOOL-MANAGEMENT-SYSTEM/tree/main/server/test' },
      { label: 'API documentation', href: 'https://github.com/HIM-coder001/CBC-BASED-SCHOOL-MANAGEMENT-SYSTEM/blob/main/server/API_DOCUMENTATION.md' },
      { label: 'Postman collection', href: 'https://github.com/HIM-coder001/CBC-BASED-SCHOOL-MANAGEMENT-SYSTEM/blob/main/server/CBC_API_Postman_Collection.json' },
      { label: 'Prisma schema', href: 'https://github.com/HIM-coder001/CBC-BASED-SCHOOL-MANAGEMENT-SYSTEM/blob/main/server/prisma/schema.prisma' },
      { label: 'CI workflow', href: 'https://github.com/HIM-coder001/CBC-BASED-SCHOOL-MANAGEMENT-SYSTEM/blob/main/.github/workflows/ci.yml' },
    ],
    demo: {
      role: 'School admin',
      email: 'admin@elgonview.sc.ke',
      password: 'qwertyuiop',
      note: 'Signs in to the Elgonview demo school. It is a shared admin account, so treat the data as a sandbox anyone can edit. The API sleeps when idle, so the first sign-in can take up to a minute.',
    },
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
      'A React and Express app that turns text prompts into images with Clipdrop, saves them to a personal gallery, and sells credit top-ups through M-Pesa STK push.',
    highlight: 'M-Pesa STK push payments',
    metric: 'M-Pesa STK push loop',
    context:
      'A small paid-usage app: generate an image from a prompt, spend one credit, and top up with M-Pesa when the balance runs out. New accounts start with 100 free credits, so the whole loop works without any setup.',
    architecture: [
      { label: 'React client', detail: 'Prompt and result view, 50-image gallery, credit packs' },
      { label: 'Express API', detail: 'JWT and bcrypt auth; one credit per image' },
      { label: 'Clipdrop + MongoDB', detail: 'Server-side generation; prompts and images saved per user' },
      { label: 'Daraja STK push', detail: 'Callback credits the buyer by account reference' },
    ],
    built: [
      'Server-side generation: the Express API forwards prompts to Clipdrop with the key kept on the server, saves the returned image and its prompt to MongoDB, and deducts one credit per image.',
      'JWT and bcrypt auth on the generate and gallery routes, with the user id read from the verified token rather than trusted from the request body.',
      'M-Pesa STK push through Daraja: the server builds the password and timestamp, sends the push request, and the callback credits the buyer matched by account reference. Three packs: KES 100 for 100 credits, KES 400 for 500, and KES 3000 for 5000.',
      'React client covering the flow end to end: prompt and result view with download, a gallery of the 50 most recent generations, and a purchase page that starts the STK push.',
    ],
    outcome:
      'A complete loop from prompt to payment callback: free credits, one-credit billing per image, and paid top-ups that land in the balance through the M-Pesa callback.',
    next: 'Add automated tests around the payment callback and make credit updates transactional so a retried callback cannot credit twice.',
    proof: [
      { label: 'M-Pesa controller', href: 'https://github.com/HIM-coder001/IMAGIFY/blob/main/server/controllers/mpesaController.js' },
      { label: 'Auth middleware', href: 'https://github.com/HIM-coder001/IMAGIFY/blob/main/server/middlewares/auth.js' },
    ],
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
      'A full-stack tracker for logging income and expenses, with monthly bar and donut charts and server-generated Excel exports.',
    highlight: 'Refresh token rotation & Excel exports',
    metric: '47 Jest tests + Docker',
    context:
      'A personal finance dashboard built around a real auth and API layer rather than a demo. Money has to stay exact, sessions have to expire safely, and every record has to belong to the right user.',
    architecture: [
      { label: 'React dashboard', detail: 'Totals, 60-day category charts, merged recent feed' },
      { label: 'Express 5 API', detail: 'Zod validation, tiered rate limits, 15-minute access tokens' },
      { label: 'MongoDB', detail: 'Aggregation pipelines; refresh tokens stored hashed' },
      { label: 'Services', detail: 'ExcelJS streaming exports, Nodemailer password resets' },
    ],
    built: [
      'Short-lived access tokens (15 minutes) with refresh tokens in HttpOnly cookies, stored hashed in MongoDB and rotated on every use. Reusing a rotated token revokes every session for that user. Password reset uses hashed, one-hour tokens sent by email with Nodemailer.',
      'Money stored as integer minor units and converted at the API boundary, so totals never drift in floating point. Every record carries an ISO currency code for future conversion.',
      'Express 5 API with Zod validation on every input, helmet, tiered rate limits (auth, password reset, general), ownership checks on deletes, and cursor-based pagination capped at 100 rows.',
      'Dashboard backed by MongoDB aggregation pipelines: totals, last 60 days by category for the bar and donut charts, and a merged feed of the 5 most recent income and expense records.',
      'Server-side Excel exports built with ExcelJS and streamed straight to the response. Profile images are stored privately and served only through an authenticated route.',
    ],
    outcome:
      'Covered by 47 Jest and Supertest tests across auth, income, expenses, categories, and middleware. Backend, frontend, and MongoDB come with Dockerfiles and a docker-compose setup, plus a step-by-step deployment guide.',
    next: 'Add budgets and recurring entries on top of the existing aggregation layer, then cover the token-reuse revoke path in an end-to-end test.',
    proof: [
      { label: 'Tests (47 across 5 suites)', href: 'https://github.com/HIM-coder001/expense-tracker/tree/main/backend/tests' },
      { label: 'Docker Compose setup', href: 'https://github.com/HIM-coder001/expense-tracker/blob/main/docker-compose.yml' },
      { label: 'Run and deploy guide', href: 'https://github.com/HIM-coder001/expense-tracker/blob/main/README.md' },
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: '/projects/expense-tracker.webp',
    repoUrl: 'https://github.com/HIM-coder001/expense-tracker',
    liveUrl: 'https://expense-tracker-two-ochre-28.vercel.app/',
  },
  {
    id: 'movie-app',
    title: 'Sinema',
    category: 'Movie discovery',
    type: 'Frontend build',
    discipline: 'frontend',
    description:
      'A React client over the TMDB API: trending titles, genre and sort filters, debounced search, and a trailer modal, all without page reloads.',
    highlight: 'Debounced TMDB search & trailer modal',
    metric: '500ms debounced search',
    context:
      'A frontend build around the TMDB API focused on one browsing loop: find a film, narrow it down, and watch the trailer without leaving the page. There is no backend; all state lives in React.',
    architecture: [
      { label: 'React UI', detail: 'Genre pills, sort dropdown, search mode, load more' },
      { label: 'Request layer', detail: '500ms debounce; /discover for browsing, /search for queries' },
      { label: 'TMDB API', detail: 'Movie details and videos fetched in parallel' },
      { label: 'Trailer modal', detail: 'Official YouTube trailer first, backdrop fallback, Escape closes' },
    ],
    built: [
      'One list, two endpoints: /discover/movie handles browsing with genre and sort parameters, while /search/movie handles text queries. A 500ms debounce keeps every keystroke from firing a request.',
      'Search is its own mode: genre pills and the sort dropdown hide while results are shown, and any query change resets to page 1.',
      'Load more appends the next page instead of replacing the list, capped at the 500-page limit TMDB allows. The trending strip pulls the top 5 movies of the week.',
      'The detail modal fetches movie details and videos in parallel, picks an official YouTube trailer or teaser first, and falls back to a backdrop image when none exists. Escape closes it.',
    ],
    outcome:
      'Deployed on Vercel as a static build; browsing, filtering, sorting, searching, and trailer playback all run against the live TMDB API.',
    next: 'Sync filters, sort, and search to the URL so a view can be refreshed or shared as a link.',
    proof: [
      { label: 'Request logic (App.jsx)', href: 'https://github.com/HIM-coder001/movie-application/blob/main/movie-app/src/App.jsx' },
      { label: 'Trailer modal source', href: 'https://github.com/HIM-coder001/movie-application/blob/main/movie-app/src/components/MovieModal.jsx' },
    ],
    stack: ['React', 'Tailwind CSS', 'TMDB API'],
    imageUrl: '/projects/sinema.webp',
    repoUrl: 'https://github.com/HIM-coder001/movie-application',
    liveUrl: 'https://cin3matic.vercel.app/',
  },
  {
    id: 'educity-university-website',
    title: 'Educity University Website',
    category: 'University website',
    type: 'Frontend build',
    discipline: 'frontend',
    description:
      'A responsive React landing site for a university: programs, campus gallery, testimonials, a video popup, and an inquiry form wired to Web3Forms.',
    highlight: 'Campus gallery & live inquiry form',
    metric: '10 components, no UI library',
    context:
      'A frontend practice piece: a full university marketing page built section by section without a UI framework or a backend. The goal was a clean responsive layout and a contact form that actually delivers.',
    architecture: [
      { label: 'React sections', detail: 'Ten components, one CSS file each, no UI library' },
      { label: 'In-page navigation', detail: 'react-scroll links and a popup video player' },
      { label: 'Inquiry form', detail: 'fetch POST to Web3Forms, no server of its own' },
      { label: 'Form states', detail: 'Sending, success, and failure handled in the client' },
    ],
    built: [
      'Ten components, from navbar and hero to programs, campus gallery, testimonials, contact, and footer, each styled with its own CSS file and no component library.',
      'Smooth in-page navigation with react-scroll, responsive layouts across screen sizes, and a popup video player triggered from the about section.',
      'The inquiry form posts to Web3Forms with fetch and shows sending, success, and failure states without a server.',
    ],
    outcome:
      'Deployed on Vercel as a static build, with the inquiry form submitting through Web3Forms to an inbox.',
    next: 'Move the hard-coded section copy into a content file or CMS so the site can be updated without a rebuild.',
    proof: [
      { label: 'Section components', href: 'https://github.com/HIM-coder001/EDUCITY--University-Website/tree/main/src/components' },
      { label: 'Inquiry form source', href: 'https://github.com/HIM-coder001/EDUCITY--University-Website/blob/main/src/components/Contact/Contact.jsx' },
    ],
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
