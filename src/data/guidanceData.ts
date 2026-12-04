export type StudentStageId =
  | 'after_10'
  | 'class_11_12'
  | 'college_early'
  | 'college_late'
  | 'graduate';

export type CareerTrackId =
  | 'swe'
  | 'data'
  | 'design'
  | 'finance'
  | 'hardware'
  | 'media';

export type WeeklyPaceId = 'light' | 'steady' | 'intensive';

export interface StudentProfile {
  stage: StudentStageId;
  track: CareerTrackId;
  pace: WeeklyPaceId;
  undecidedMode: boolean;
}

export interface StageOption {
  id: StudentStageId;
  label: string;
  shortLabel: string;
  question: string;
  priorityFocus: string;
  recommendedStepIndex: number;
}

export interface PaceOption {
  id: WeeklyPaceId;
  label: string;
  hoursLabel: string;
  multiplier: number;
}

export interface StreamOption {
  id: string;
  name: string;
  subjects: string[];
  mathIntensity: 'High' | 'Moderate' | 'Low / Optional';
  degreesUnlocked: string[];
  careersUnlocked: string[];
  bestIf: string;
  watchOut: string;
  recommendedTracks: CareerTrackId[];
}

export interface CourseItem {
  id: string;
  order: number;
  title: string;
  provider: string;
  durationWeeks: number;
  cost: 'Free' | 'Free Audit';
  outcome: string;
  url: string;
}

export interface SkillItem {
  id: string;
  name: string;
  tier: 'Foundation' | 'Core Tool' | 'Differentiator';
  estimatedWeeks: number;
  whyItMatters: string;
}

export interface ProjectBlueprint {
  id: string;
  tier: 'Starter' | 'Intermediate' | 'Capstone';
  title: string;
  buildTime: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  recruiterSignal: string;
}

export interface HackathonMatch {
  id: string;
  name: string;
  organizer: string;
  cadence: string;
  beginnerFriendly: boolean;
  format: string;
  whyJoin: string;
  url: string;
}

export interface TrackBlueprint {
  id: CareerTrackId;
  title: string;
  shortTitle: string;
  tagline: string;
  dayInLife: string;
  fortyEightHourTest: string;
  entryRoles: string[];
  recommendedStreamsAfter10: string[];
  courses: CourseItem[];
  skills: SkillItem[];
  projects: ProjectBlueprint[];
  hackathons: HackathonMatch[];
  internshipPortals: { name: string; focus: string; url: string }[];
  firstJobMilestone: string;
}

export type OpportunityCategory =
  | 'Hackathons'
  | 'Internships'
  | 'Courses & Fellowships'
  | 'First Job Portals';

export interface OpportunityItem {
  id: string;
  title: string;
  platform: string;
  category: OpportunityCategory;
  tracks: CareerTrackId[];
  beginnerFriendly: boolean;
  cost: string;
  format: string;
  cadence: string;
  description: string;
  actionLabel: string;
  url: string;
}

export interface OutreachTemplate {
  id: string;
  title: string;
  audience: string;
  subject: string;
  body: string;
}

export const STAGE_OPTIONS: StageOption[] = [
  {
    id: 'after_10',
    label: 'After Class 10',
    shortLabel: 'Class 10',
    question: 'Which stream and subjects keep the right doors open?',
    priorityFocus: 'Pick your Class 11–12 stream deliberately and test interests early with low-pressure weekend builds.',
    recommendedStepIndex: 0,
  },
  {
    id: 'class_11_12',
    label: 'Class 11–12',
    shortLabel: 'Class 11–12',
    question: 'Which degree, entrance path, and foundational skills should I build?',
    priorityFocus: 'Lock in core subjects, try one beginner course, and explore what day-to-day work feels like before college.',
    recommendedStepIndex: 1,
  },
  {
    id: 'college_early',
    label: 'College Year 1–2',
    shortLabel: 'Year 1–2',
    question: 'Which skills to learn, projects to build, and beginner hackathons to try?',
    priorityFocus: 'Build core technical or creative depth, ship 2 real projects, and join your first beginner hackathon.',
    recommendedStepIndex: 2,
  },
  {
    id: 'college_late',
    label: 'College Year 3–4',
    shortLabel: 'Year 3–4',
    question: 'How do I turn projects into internships and full-time offers?',
    priorityFocus: 'Ship a strong capstone project, apply consistently across curated internship portals, and practice interviews.',
    recommendedStepIndex: 4,
  },
  {
    id: 'graduate',
    label: 'Recent Graduate',
    shortLabel: 'Graduate',
    question: 'How do I bridge the gap to my first full-time job?',
    priorityFocus: 'Tighten your portfolio proof, run daily targeted outreach, and target entry-level hiring pipelines.',
    recommendedStepIndex: 5,
  },
];

export const PACE_OPTIONS: PaceOption[] = [
  { id: 'light', label: 'Alongside School/Exams', hoursLabel: '4–6 hrs / week', multiplier: 1.6 },
  { id: 'steady', label: 'Balanced Semester Pace', hoursLabel: '8–12 hrs / week', multiplier: 1 },
  { id: 'intensive', label: 'Break / Job-Hunt Sprint', hoursLabel: '15–20 hrs / week', multiplier: 0.65 },
];

export const STREAMS_DATA: StreamOption[] = [
  {
    id: 'pcm',
    name: 'Science with Mathematics (PCM)',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science / Economics'],
    mathIntensity: 'High',
    degreesUnlocked: [
      'B.Tech / B.E. (CS, AI, Electronics, Mechanical)',
      'B.Sc. Mathematics, Physics, Statistics, Data Science',
      'B.Des (Industrial / Product Design)',
      'BBA / Economics / Quantitative Finance',
    ],
    careersUnlocked: [
      'Software Engineer',
      'Data Scientist / ML Engineer',
      'Robotics & Embedded Engineer',
      'Product Designer or Management Consultant',
    ],
    bestIf: 'You want maximum future flexibility across engineering, computing, design, and finance—and are willing to practice problem-solving daily.',
    watchOut: 'Heavy numerical workload in Class 11–12. Only pick CS/JEE prep paths if you enjoy structured problem solving, not out of peer pressure.',
    recommendedTracks: ['swe', 'data', 'hardware', 'design', 'finance'],
  },
  {
    id: 'pcb',
    name: 'Science with Biology (PCB)',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Psychology / Biotechnology'],
    mathIntensity: 'Moderate',
    degreesUnlocked: [
      'MBBS, BDS, Allied Health & Physiotherapy',
      'B.Sc. Biotechnology, Genetics, Neuroscience',
      'B.Pharm & Bioinformatics (with bridge math)',
      'B.Des / B.A. Psychology & UX Research',
    ],
    careersUnlocked: [
      'Clinical & Medical Practitioner',
      'Biotech / Bioinformatics Researcher',
      'HealthTech Product Specialist',
      'Cognitive & UX Researcher',
    ],
    bestIf: 'You are genuinely curious about living systems, medicine, neuroscience, or healthcare and comfortable with deep memorization plus lab reasoning.',
    watchOut: 'Dropping Mathematics entirely closes most B.Tech engineering degrees later. Consider keeping Applied/Core Math if undecided.',
    recommendedTracks: ['data', 'design', 'media'],
  },
  {
    id: 'commerce_math',
    name: 'Commerce with Mathematics',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Applied or Core Mathematics'],
    mathIntensity: 'Moderate',
    degreesUnlocked: [
      'B.Com (Hons), BBA, BMS, IPM',
      'B.A. / B.Sc. Economics & Finance',
      'Chartered Accountancy (CA), CFA track',
      'BCA / Data Analytics (with Math)',
    ],
    careersUnlocked: [
      'Financial & Investment Analyst',
      'Product Manager / Business Operations',
      'Management Consultant',
      'Data & FinTech Analyst',
    ],
    bestIf: 'You enjoy understanding how companies make money, analyzing market numbers, and building business or product strategy.',
    watchOut: 'Skipping Mathematics in Commerce narrows top Economics (Hons) and quantitative finance admissions—keep Math if you can.',
    recommendedTracks: ['finance', 'data', 'design', 'media'],
  },
  {
    id: 'humanities',
    name: 'Humanities & Social Sciences',
    subjects: ['Psychology', 'Economics / Political Science', 'History / Sociology', 'Media / Design'],
    mathIntensity: 'Low / Optional',
    degreesUnlocked: [
      'B.Des (UI/UX, Visual Communication)',
      'B.A. Psychology, Economics, Public Policy, Law (CLAT)',
      'Mass Communication, Journalism & Digital Media',
      'Liberal Arts & Interdisciplinary Tech-Policy',
    ],
    careersUnlocked: [
      'UX Designer & Design Researcher',
      'Technical Writer & Content Strategist',
      'Corporate Lawyer / Policy Analyst',
      'Product Marketing & Developer Advocate',
    ],
    bestIf: 'You think deeply about human behavior, communication, visual storytelling, law, or how society interacts with technology.',
    watchOut: 'Pair Humanities with Economics, Psychology, or a Design portfolio so your degree connects cleanly to high-growth industries.',
    recommendedTracks: ['design', 'media', 'finance'],
  },
];

export const TRACK_BLUEPRINTS: Record<CareerTrackId, TrackBlueprint> = {
  swe: {
    id: 'swe',
    title: 'Software & Web Engineering',
    shortTitle: 'Software Engineering',
    tagline: 'Build web apps, APIs, mobile tools, and scalable software products.',
    dayInLife:
      'Break a product problem into clear tasks, write TypeScript/Python code, debug edge cases, review teammates’ code, and ship reliable features to real users.',
    fortyEightHourTest:
      'Build a working personal expense or habit tracker webpage using HTML, CSS, and basic JavaScript in one weekend. Notice if debugging feels rewarding.',
    entryRoles: ['Frontend Developer', 'Full-Stack Intern', 'Backend Engineer', 'Mobile App Developer'],
    recommendedStreamsAfter10: ['Science with Mathematics (PCM)', 'Commerce with Math + BCA path'],
    courses: [
      {
        id: 'swe-c1',
        order: 1,
        title: 'CS50x: Introduction to Computer Science',
        provider: 'Harvard / edX',
        durationWeeks: 6,
        cost: 'Free',
        outcome: 'Understand how code, memory, algorithms, and the web actually work underneath.',
        url: 'https://cs50.harvard.edu/x/',
      },
      {
        id: 'swe-c2',
        order: 2,
        title: 'Responsive Web Design & JavaScript Algorithms',
        provider: 'freeCodeCamp',
        durationWeeks: 5,
        cost: 'Free',
        outcome: 'Write fluent HTML, modern CSS layouts, and JavaScript logic through hands-on exercises.',
        url: 'https://www.freecodecamp.org/learn/',
      },
      {
        id: 'swe-c3',
        order: 3,
        title: 'Full Stack Open (React, Node.js, TypeScript)',
        provider: 'University of Helsinki',
        durationWeeks: 8,
        cost: 'Free',
        outcome: 'Build modern full-stack web apps with REST APIs, databases, and automated tests.',
        url: 'https://fullstackopen.com/en/',
      },
      {
        id: 'swe-c4',
        order: 4,
        title: 'Striver A2Z DSA Sheet (Core Patterns)',
        provider: 'takeUforward',
        durationWeeks: 6,
        cost: 'Free',
        outcome: 'Master arrays, recursion, trees, and graphs needed for technical internship interviews.',
        url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/',
      },
    ],
    skills: [
      { id: 'swe-s1', name: 'Git & GitHub Version Control', tier: 'Foundation', estimatedWeeks: 1, whyItMatters: 'Every software team collaborates via branches and pull requests.' },
      { id: 'swe-s2', name: 'HTML, Tailwind CSS & Accessibility', tier: 'Foundation', estimatedWeeks: 2, whyItMatters: 'Lets you turn any idea into a clean, responsive interface.' },
      { id: 'swe-s3', name: 'JavaScript & TypeScript', tier: 'Core Tool', estimatedWeeks: 4, whyItMatters: 'The primary language stack for web frontends and Node backends.' },
      { id: 'swe-s4', name: 'React & State Architecture', tier: 'Core Tool', estimatedWeeks: 4, whyItMatters: 'Most widely hired frontend framework for internships and startups.' },
      { id: 'swe-s5', name: 'SQL / PostgreSQL & REST APIs', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Connects your interface to real persistent user data.' },
      { id: 'swe-s6', name: 'Data Structures, Testing & Deployment', tier: 'Differentiator', estimatedWeeks: 5, whyItMatters: 'Separates hobbyists from production-ready junior engineers.' },
    ],
    projects: [
      {
        id: 'swe-p1',
        tier: 'Starter',
        title: 'Campus Study Timer & Task Matrix',
        buildTime: '1 weekend',
        summary: 'A clean browser app with Pomodoro intervals, subject tags, and localStorage persistence.',
        deliverables: ['Responsive desktop + mobile UI', 'Local data persistence', 'Deployed live link on Vercel/Netlify'],
        tools: ['HTML', 'Tailwind CSS', 'TypeScript'],
        recruiterSignal: 'Proves you can ship a finished, bug-free tool instead of leaving tutorials half-done.',
      },
      {
        id: 'swe-p2',
        tier: 'Intermediate',
        title: 'Peer Notes & Past Paper Exchange',
        buildTime: '2–3 weeks',
        summary: 'Searchable repository where students filter verified study notes by course code, semester, and topic.',
        deliverables: ['Backend API + database schema', 'Search & multi-filter state', 'File upload & clean error states'],
        tools: ['React', 'Node.js / Express', 'PostgreSQL'],
        recruiterSignal: 'Shows full-stack data modeling, API design, and solving a real student pain point.',
      },
      {
        id: 'swe-p3',
        tier: 'Capstone',
        title: 'Live Collaborative Study Room / Code Review Hub',
        buildTime: '4–5 weeks',
        summary: 'Real-time shared workspace with authentication, role permissions, and automated tests.',
        deliverables: ['Auth + protected routes', 'Real-time state updates', 'Automated unit/integration tests & README architecture diagram'],
        tools: ['TypeScript', 'React', 'WebSockets / Postgres', 'Vitest'],
        recruiterSignal: 'Demonstrates engineering maturity, system trade-offs, and production readiness.',
      },
    ],
    hackathons: [
      {
        id: 'swe-h1',
        name: 'MLH Global Hack Week & Local Student Hackathons',
        organizer: 'Major League Hacking',
        cadence: 'Monthly & Seasonal',
        beginnerFriendly: true,
        format: 'Online & In-Person',
        whyJoin: 'Designed specifically for first-time builders with live workshops and mentor office hours.',
        url: 'https://mlh.io/seasons/2026/events',
      },
      {
        id: 'swe-h2',
        name: 'Smart India Hackathon (SIH)',
        organizer: 'Ministry of Education Innovation Cell',
        cadence: 'Annual (Aug–Dec)',
        beginnerFriendly: true,
        format: 'College Teams (6 students)',
        whyJoin: 'Solve real civic and industry problem statements with huge resume recognition.',
        url: 'https://www.sih.gov.in/',
      },
      {
        id: 'swe-h3',
        name: 'Devpost Open Student Challenges',
        organizer: 'Devpost',
        cadence: 'Year-round weekly events',
        beginnerFriendly: true,
        format: 'Global Online',
        whyJoin: 'Find 48-hour themed tracks, solo or team-based, to force yourself to ship fast.',
        url: 'https://devpost.com/hackathons',
      },
    ],
    internshipPortals: [
      { name: 'Wellfound (AngelList)', focus: 'Early-stage startups hiring engineering interns', url: 'https://wellfound.com/jobs' },
      { name: 'YC Work at a Startup', focus: 'High-growth Y Combinator startups', url: 'https://www.workatastartup.com/' },
      { name: 'Google Summer of Code (GSoC)', focus: 'Paid open-source mentorship for students', url: 'https://summerofcode.withgoogle.com/' },
      { name: 'Internshala / Unstop', focus: 'Student-first internships & campus hiring tracks', url: 'https://internshala.com/' },
    ],
    firstJobMilestone: '2 deployed full-stack projects + 150 solved DSA problems + 25 tailored cold/portal applications per month.',
  },
  data: {
    id: 'data',
    title: 'Data Science & Applied AI',
    shortTitle: 'Data & Applied AI',
    tagline: 'Turn messy datasets into clear decisions, forecasts, and intelligent models.',
    dayInLife:
      'Query databases with SQL, clean noisy real-world spreadsheets, visualize trends, train predictive models in Python, and explain findings to product teams.',
    fortyEightHourTest:
      'Download a public movie or city weather CSV dataset, open Google Colab, and plot 3 surprising charts answering real questions.',
    entryRoles: ['Data Analyst Intern', 'Junior Data Scientist', 'ML Engineer Intern', 'BI & Analytics Associate'],
    recommendedStreamsAfter10: ['Science with Mathematics (PCM)', 'Commerce with Core Math / Statistics'],
    courses: [
      {
        id: 'data-c1',
        order: 1,
        title: 'Python & Pandas Fundamentals',
        provider: 'Kaggle Learn',
        durationWeeks: 3,
        cost: 'Free',
        outcome: 'Manipulate tables, handle missing values, and build clean data scripts quickly.',
        url: 'https://www.kaggle.com/learn',
      },
      {
        id: 'data-c2',
        order: 2,
        title: 'SQLBolt + Mode SQL Analytics Tutorial',
        provider: 'SQLBolt / Mode',
        durationWeeks: 2,
        cost: 'Free',
        outcome: 'Write joins, aggregations, and window functions used in 90% of analyst interviews.',
        url: 'https://sqlbolt.com/',
      },
      {
        id: 'data-c3',
        order: 3,
        title: 'StatQuest: Statistics & Machine Learning Foundations',
        provider: 'StatQuest / Josh Starmer',
        durationWeeks: 4,
        cost: 'Free',
        outcome: 'Build deep visual intuition for probability, regression, trees, and evaluation metrics.',
        url: 'https://statquest.org/video-index/',
      },
      {
        id: 'data-c4',
        order: 4,
        title: 'Practical Deep Learning for Coders',
        provider: 'fast.ai',
        durationWeeks: 6,
        cost: 'Free',
        outcome: 'Train and deploy real vision, text, and tabular ML models from scratch.',
        url: 'https://course.fast.ai/',
      },
    ],
    skills: [
      { id: 'data-s1', name: 'Spreadsheet Modeling & Pivot Analysis', tier: 'Foundation', estimatedWeeks: 1, whyItMatters: 'Fastest way business teams explore numbers daily.' },
      { id: 'data-s2', name: 'SQL Querying & Window Functions', tier: 'Foundation', estimatedWeeks: 2, whyItMatters: 'Non-negotiable filter in almost every data internship screen.' },
      { id: 'data-s3', name: 'Python, Pandas & NumPy', tier: 'Core Tool', estimatedWeeks: 4, whyItMatters: 'Standard toolkit for cleaning, transforming, and analyzing datasets.' },
      { id: 'data-s4', name: 'Exploratory Visualization (Matplotlib / Tableau)', tier: 'Core Tool', estimatedWeeks: 2, whyItMatters: 'Insights have zero impact unless decision-makers can read them.' },
      { id: 'data-s5', name: 'Scikit-Learn & Model Evaluation', tier: 'Core Tool', estimatedWeeks: 4, whyItMatters: 'Trains classification, clustering, and forecasting models rigorously.' },
      { id: 'data-s6', name: 'Experiment Design & Deployed ML Demos', tier: 'Differentiator', estimatedWeeks: 4, whyItMatters: 'Shows you can connect model accuracy to real business metrics.' },
    ],
    projects: [
      {
        id: 'data-p1',
        tier: 'Starter',
        title: 'Student Cost-of-Living & Transit Explorer',
        buildTime: '1 weekend',
        summary: 'Clean public city datasets in Python/SQL and publish a crisp 4-chart visual story.',
        deliverables: ['Clean Jupyter notebook', 'Clear executive summary of 3 insights', 'Published on GitHub'],
        tools: ['Python', 'Pandas', 'Matplotlib'],
        recruiterSignal: 'Shows structured analytical thinking rather than random scatterplots.',
      },
      {
        id: 'data-p2',
        tier: 'Intermediate',
        title: 'E-Commerce Churn & Cohort SQL Dashboard',
        buildTime: '2–3 weeks',
        summary: 'Analyze 50k+ transaction rows with SQL cohorts to pinpoint why users drop off after month 1.',
        deliverables: ['SQL query script library', 'Interactive KPI dashboard', 'Written recommendation memo'],
        tools: ['SQL', 'Python', 'Tableau / PowerBI'],
        recruiterSignal: 'Mirrors exact take-home assignments given by product and fintech startups.',
      },
      {
        id: 'data-p3',
        tier: 'Capstone',
        title: 'End-to-End Price / Demand Forecasting Web App',
        buildTime: '4 weeks',
        summary: 'Train a baseline + gradient-boosted model, compare error metrics, and wrap it in a live interactive app.',
        deliverables: ['Baseline vs tuned model comparison', 'Live Streamlit/FastAPI demo', 'Data drift & limitation notes'],
        tools: ['Scikit-Learn', 'XGBoost', 'FastAPI / Streamlit'],
        recruiterSignal: 'Proves you can ship an end-to-end data product, not just static notebooks.',
      },
    ],
    hackathons: [
      {
        id: 'data-h1',
        name: 'Kaggle Getting Started & Playground Competitions',
        organizer: 'Kaggle',
        cadence: 'Monthly',
        beginnerFriendly: true,
        format: 'Online Solo or Team',
        whyJoin: 'Learn feature engineering and cross-validation by reading top public notebooks.',
        url: 'https://www.kaggle.com/competitions',
      },
      {
        id: 'data-h2',
        name: 'NASA International Space Apps Challenge',
        organizer: 'NASA & Global Partners',
        cadence: 'Annual (October)',
        beginnerFriendly: true,
        format: 'Global Hybrid (48 hrs)',
        whyJoin: 'Work with real Earth-observation and climate datasets in welcoming multidisciplinary teams.',
        url: 'https://www.spaceappschallenge.org/',
      },
      {
        id: 'data-h3',
        name: 'Unstop Data Science & Analytics Case Tracks',
        organizer: 'Corporate & Campus Partners',
        cadence: 'Year-round',
        beginnerFriendly: true,
        format: 'Online Rounds',
        whyJoin: 'Direct pathway to analytics internships and pre-placement interviews (PPIs).',
        url: 'https://unstop.com/competitions',
      },
    ],
    internshipPortals: [
      { name: 'LinkedIn Entry-Level Analytics', focus: 'Filter by "Intern" + SQL/Python roles', url: 'https://www.linkedin.com/jobs/' },
      { name: 'Kaggle Jobs & Community Boards', focus: 'Applied ML & research teams', url: 'https://www.kaggle.com/' },
      { name: 'Wellfound Startup Data Roles', focus: 'Product analyst & data engineering internships', url: 'https://wellfound.com/jobs' },
      { name: 'Unstop Corporate Challenges', focus: 'Hiring challenges with direct interview fast-tracks', url: 'https://unstop.com/' },
    ],
    firstJobMilestone: '3 business-framed case studies + fluent SQL window functions + 1 live deployed ML/analytics tool.',
  },
  design: {
    id: 'design',
    title: 'Product Design & UX',
    shortTitle: 'Product Design & UX',
    tagline: 'Design intuitive digital interfaces, user flows, and cohesive design systems.',
    dayInLife:
      'Interview users to uncover friction, sketch wireframes, prototype interactive screens in Figma, test flows with real people, and collaborate with engineers.',
    fortyEightHourTest:
      'Pick one frustrating app you use daily (like your college portal), sketch a cleaner 3-screen flow on paper, and build it in Figma.',
    entryRoles: ['UI/UX Design Intern', 'Associate Product Designer', 'Design Systems Intern', 'UX Researcher'],
    recommendedStreamsAfter10: ['Any stream (Humanities, Commerce, or PCM) + Design portfolio'],
    courses: [
      {
        id: 'des-c1',
        order: 1,
        title: 'Figma Official Learn Design & Auto Layout',
        provider: 'Figma Education',
        durationWeeks: 2,
        cost: 'Free',
        outcome: 'Learn frames, components, spacing systems, and interactive prototyping cleanly.',
        url: 'https://help.figma.com/hc/en-us/categories/360002051613',
      },
      {
        id: 'des-c2',
        order: 2,
        title: 'Google UX Design Foundations',
        provider: 'Coursera (Free Audit)',
        durationWeeks: 5,
        cost: 'Free Audit',
        outcome: 'Master user interviews, problem framing, wireframing, and usability testing.',
        url: 'https://www.coursera.org/professional-certificates/google-ux-design',
      },
      {
        id: 'des-c3',
        order: 3,
        title: 'Refactoring UI & Accessibility Principles',
        provider: 'W3C WAI + Community Guides',
        durationWeeks: 3,
        cost: 'Free',
        outcome: 'Sharpen visual hierarchy, typography scale, color contrast, and form usability.',
        url: 'https://www.w3.org/WAI/fundamentals/accessibility-intro/',
      },
    ],
    skills: [
      { id: 'des-s1', name: 'Visual Hierarchy & Typography', tier: 'Foundation', estimatedWeeks: 2, whyItMatters: 'Makes interfaces readable in 3 seconds without clutter.' },
      { id: 'des-s2', name: 'User Flows & Wireframing', tier: 'Foundation', estimatedWeeks: 2, whyItMatters: 'Solves navigation logic before spending hours polishing pixels.' },
      { id: 'des-s3', name: 'Figma Components & Auto Layout', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Industry standard tool expected at 95% of design internships.' },
      { id: 'des-s4', name: 'Usability Testing & User Interviews', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Proves your designs are grounded in real user behavior, not guesses.' },
      { id: 'des-s5', name: 'Design Systems & WCAG Contrast', tier: 'Core Tool', estimatedWeeks: 2, whyItMatters: 'Shows engineering empathy and scalable craft.' },
      { id: 'des-s6', name: 'Basic HTML/CSS & Motion Prototyping', tier: 'Differentiator', estimatedWeeks: 3, whyItMatters: 'Lets you collaborate seamlessly with frontend engineers.' },
    ],
    projects: [
      {
        id: 'des-p1',
        tier: 'Starter',
        title: 'Local Transit or Hostel Mess Booking Redesign',
        buildTime: '1 weekend',
        summary: 'Redesign a real clunky student flow into a fast 4-screen mobile prototype with clear error states.',
        deliverables: ['Before/after audit notes', 'Figma prototype link', '3-minute Loom walkthrough'],
        tools: ['Figma', 'Pen & Paper'],
        recruiterSignal: 'Shows sharp product critique and attention to edge cases.',
      },
      {
        id: 'des-p2',
        tier: 'Intermediate',
        title: 'End-to-End Case Study: First-Time Investor or Budget App',
        buildTime: '3 weeks',
        summary: 'Interview 5 classmates, synthesize pain points, and design an accessible multi-screen workflow.',
        deliverables: ['Research synthesis notes', 'Interactive prototype', 'Usability test findings & iteration'],
        tools: ['Figma', 'FigJam', 'Maze / Google Forms'],
        recruiterSignal: 'Demonstrates full UX process from discovery to tested iteration.',
      },
      {
        id: 'des-p3',
        tier: 'Capstone',
        title: 'Shipped Collaboration with a Student Developer',
        buildTime: '4 weeks',
        summary: 'Partner with an engineer at a hackathon or campus club to ship a real live web product.',
        deliverables: ['Tokenized component library', 'Developer handoff specs', 'Live shipped URL + metrics'],
        tools: ['Figma', 'Design Tokens', 'Live Web App'],
        recruiterSignal: 'Real shipped products beat Dribbble concept art in every junior design interview.',
      },
    ],
    hackathons: [
      {
        id: 'des-h1',
        name: 'Adobe / Figma Campus Designathons',
        organizer: 'University Design Clubs & Unstop',
        cadence: 'Seasonal',
        beginnerFriendly: true,
        format: 'Online 24–48 hrs',
        whyJoin: 'Practice rapid problem framing and crisp visual storytelling under time limits.',
        url: 'https://unstop.com/hackathons',
      },
      {
        id: 'des-h2',
        name: 'MLH Hackathons (Design Track)',
        organizer: 'Major League Hacking',
        cadence: 'Monthly',
        beginnerFriendly: true,
        format: 'Global Online & Campus',
        whyJoin: 'Engineering teams desperately need strong UX designers—you immediately stand out.',
        url: 'https://mlh.io/',
      },
    ],
    internshipPortals: [
      { name: 'Wellfound Design Internships', focus: 'Product startups seeking generalist UI/UX interns', url: 'https://wellfound.com/jobs' },
      { name: 'Cofolios & Bestfolios', focus: 'Benchmark real winning intern portfolios at top teams', url: 'https://www.cofolios.com/' },
      { name: 'Internshala UI/UX Track', focus: 'Entry-level design internships for building real client work', url: 'https://internshala.com/' },
    ],
    firstJobMilestone: 'A clean 3-case-study portfolio website (Notion or Framer/Web) featuring at least 1 real shipped product.',
  },
  finance: {
    id: 'finance',
    title: 'Business, Finance & Product',
    shortTitle: 'Business & Product',
    tagline: 'Analyze markets, build financial models, and steer product strategy.',
    dayInLife:
      'Analyze user funnels or financial statements, run structured experiments, write crisp one-page product specs, and coordinate engineering, design, and growth teams.',
    fortyEightHourTest:
      'Pick a public company or startup you use daily and write a 1-page teardown: how they make money, their biggest bottleneck, and 2 concrete fixes.',
    entryRoles: ['Product Analyst Intern', 'Associate Product Manager (APM)', 'Financial Analyst', 'Founder’s Office Intern'],
    recommendedStreamsAfter10: ['Commerce with Mathematics', 'Science PCM + Economics/Management'],
    courses: [
      {
        id: 'fin-c1',
        order: 1,
        title: 'Financial Markets & Valuation Basics',
        provider: 'Khan Academy / Yale Open Courses',
        durationWeeks: 4,
        cost: 'Free',
        outcome: 'Understand balance sheets, unit economics, discounting, and market mechanics.',
        url: 'https://www.khanacademy.org/economics-finance-domain/core-finance',
      },
      {
        id: 'fin-c2',
        order: 2,
        title: 'Product Management & Growth Teardowns',
        provider: 'Y Combinator Startup School',
        durationWeeks: 3,
        cost: 'Free',
        outcome: 'Learn how startups find product-market fit, measure retention, and prioritize features.',
        url: 'https://www.startupschool.org/',
      },
      {
        id: 'fin-c3',
        order: 3,
        title: 'Excel Financial Modeling & SQL Basics',
        provider: 'Corporate Finance Institute (Free Prep) + SQLBolt',
        durationWeeks: 4,
        cost: 'Free',
        outcome: 'Build 3-statement models and query live user cohorts independently.',
        url: 'https://sqlbolt.com/',
      },
    ],
    skills: [
      { id: 'fin-s1', name: 'Unit Economics & Financial Statements', tier: 'Foundation', estimatedWeeks: 2, whyItMatters: 'Core language of business decisions and startup viability.' },
      { id: 'fin-s2', name: 'Excel / Google Sheets Modeling', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Required in 90% of analyst and consulting case rounds.' },
      { id: 'fin-s3', name: 'SQL & Funnel Analytics', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Lets product/business interns pull answers without waiting on engineers.' },
      { id: 'fin-s4', name: 'Structured Problem Solving & PRDs', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Helps you write crystal-clear product specs and case pitches.' },
      { id: 'fin-s5', name: 'Executive Storytelling & Slide Craft', tier: 'Differentiator', estimatedWeeks: 2, whyItMatters: 'Concise 5-slide memos win leadership trust fast.' },
    ],
    projects: [
      {
        id: 'fin-p1',
        tier: 'Starter',
        title: 'Product Teardown & Retention Diagnosis',
        buildTime: '1 weekend',
        summary: 'Write a crisp 2-page product teardown of a consumer app with wireframed onboarding improvements.',
        deliverables: ['Problem & metric breakdown', 'Annotated user flow fix', 'Published Notion/PDF link'],
        tools: ['Notion', 'Figma / Whimsical'],
        recruiterSignal: 'Shows sharp product sense and structured communication.',
      },
      {
        id: 'fin-p2',
        tier: 'Intermediate',
        title: '3-Statement Valuation & Sensitivity Model',
        buildTime: '2 weeks',
        summary: 'Model revenue drivers, costs, and cash flow scenarios for a public consumer or SaaS company.',
        deliverables: ['Clean dynamic spreadsheet', 'Assumptions tab', '1-page investment memo'],
        tools: ['Excel / Google Sheets'],
        recruiterSignal: 'Proves rigorous quantitative modeling and clean spreadsheet hygiene.',
      },
      {
        id: 'fin-p3',
        tier: 'Capstone',
        title: 'Zero-to-One Micro-Venture or Campus Initiative',
        buildTime: '4 weeks',
        summary: 'Launch a real micro-product, newsletter, or campus service and track acquisition, conversion, and revenue.',
        deliverables: ['Live landing page', '50+ real users or test interviews', 'Metrics retrospective'],
        tools: ['Sheets', 'SQL / Analytics', 'Landing Page Builder'],
        recruiterSignal: 'Founders and APM recruiters love proof of real-world hustle and ownership.',
      },
    ],
    hackathons: [
      {
        id: 'fin-h1',
        name: 'Unstop Case Study & B-Plan Competitions',
        organizer: 'Top Business Schools & Corporates',
        cadence: 'Year-round',
        beginnerFriendly: true,
        format: 'Online Deck + Finals',
        whyJoin: 'Sharpens structured thinking and unlocks direct corporate PPIs.',
        url: 'https://unstop.com/competitions',
      },
      {
        id: 'fin-h2',
        name: 'Product & FinTech Ideathons',
        organizer: 'Devpost & Campus E-Cells',
        cadence: 'Monthly',
        beginnerFriendly: true,
        format: 'Hybrid Teams',
        whyJoin: 'Lead product strategy, user research, and pitch narrative alongside student coders.',
        url: 'https://devpost.com/hackathons',
      },
    ],
    internshipPortals: [
      { name: 'YC Work at a Startup (Operations / Product)', focus: 'Founder’s Office & generalist intern tracks', url: 'https://www.workatastartup.com/' },
      { name: 'Unstop Corporate Case Challenges', focus: 'APM & consulting internship pipelines', url: 'https://unstop.com/' },
      { name: 'LinkedIn APM & Analyst Programs', focus: 'Structured summer analyst & APM cohorts', url: 'https://www.linkedin.com/jobs/' },
    ],
    firstJobMilestone: '3 crisp product/financial case memos + SQL fluency + 1 real initiative with measurable user numbers.',
  },
  hardware: {
    id: 'hardware',
    title: 'Electronics, Robotics & Embedded',
    shortTitle: 'Hardware & Robotics',
    tagline: 'Design circuits, microcontroller firmware, IoT devices, and autonomous machines.',
    dayInLife:
      'Read component datasheets, write C/C++ firmware for microcontrollers, probe signals on an oscilloscope, design PCBs, and test physical prototypes.',
    fortyEightHourTest:
      'Simulate an Arduino traffic light or smart plant moisture sensor on Wokwi (free browser simulator) and write the control logic in C++.',
    entryRoles: ['Embedded Systems Intern', 'Firmware Engineer', 'Robotics Software Intern', 'VLSI / Hardware Trainee'],
    recommendedStreamsAfter10: ['Science with Mathematics & Physics (PCM)'],
    courses: [
      {
        id: 'hw-c1',
        order: 1,
        title: 'Digital Electronics & Circuits Foundations',
        provider: 'NPTEL / Khan Academy Electrical Engineering',
        durationWeeks: 4,
        cost: 'Free',
        outcome: 'Understand voltage, current, logic gates, PWM, and basic circuit analysis.',
        url: 'https://nptel.ac.in/',
      },
      {
        id: 'hw-c2',
        order: 2,
        title: 'C Programming & Embedded Microcontroller Basics',
        provider: 'MIT OCW / Wokwi Simulator',
        durationWeeks: 5,
        cost: 'Free',
        outcome: 'Write clean C firmware, handle interrupts, timers, I2C, and UART communication.',
        url: 'https://wokwi.com/',
      },
      {
        id: 'hw-c3',
        order: 3,
        title: 'PCB Design in KiCad + ROS2 Basics',
        provider: 'KiCad Docs & ROS2 Official Tutorials',
        durationWeeks: 5,
        cost: 'Free',
        outcome: 'Route a two-layer schematic/PCB and simulate autonomous robot nodes.',
        url: 'https://docs.ros.org/',
      },
    ],
    skills: [
      { id: 'hw-s1', name: 'Circuit Analysis & Multimeter Debugging', tier: 'Foundation', estimatedWeeks: 2, whyItMatters: 'Saves you from frying boards and speeds up hardware troubleshooting.' },
      { id: 'hw-s2', name: 'C / Embedded C++ Programming', tier: 'Core Tool', estimatedWeeks: 4, whyItMatters: 'Primary language running on microcontrollers and edge devices.' },
      { id: 'hw-s3', name: 'ESP32 / Arduino & Sensor Protocols (I2C/SPI)', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Lets you interface real sensors, motors, and wireless telemetry.' },
      { id: 'hw-s4', name: 'KiCad Schematic & PCB Layout', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Turns breadboard prototypes into real manufacturable boards.' },
      { id: 'hw-s5', name: 'RTOS / Linux / ROS2 Fundamentals', tier: 'Differentiator', estimatedWeeks: 5, whyItMatters: 'Critical for robotics, drones, and automotive systems teams.' },
    ],
    projects: [
      {
        id: 'hw-p1',
        tier: 'Starter',
        title: 'Simulated Smart Environmental Node',
        buildTime: '1 weekend',
        summary: 'Build a temperature + threshold alert controller in Wokwi with clean state-machine C++ code.',
        deliverables: ['Working Wokwi simulation link', 'State diagram', 'Clean commented firmware'],
        tools: ['C++', 'ESP32 / Wokwi'],
        recruiterSignal: 'Proves you can build and verify firmware even before buying expensive kits.',
      },
      {
        id: 'hw-p2',
        tier: 'Intermediate',
        title: 'Custom 2-Layer Sensor Carrier PCB',
        buildTime: '3 weeks',
        summary: 'Design a schematic and 2-layer PCB in KiCad with voltage regulation, USB-C, and sensor headers.',
        deliverables: ['KiCad schematic & layout files', 'Bill of Materials (BOM)', 'Design rule check report'],
        tools: ['KiCad', 'Datasheet Engineering'],
        recruiterSignal: 'Hardware managers rarely see students who actually know clean PCB layout rules.',
      },
      {
        id: 'hw-p3',
        tier: 'Capstone',
        title: 'Autonomous Line/Obstacle Bot or IoT Telemetry Rig',
        buildTime: '5 weeks',
        summary: 'Combine closed-loop PID motor control with live wireless telemetry logging to a web dashboard.',
        deliverables: ['Hardware demo video', 'Firmware GitHub repo', 'Latency & power test results'],
        tools: ['Embedded C', 'PID Control', 'MQTT / Web Dashboard'],
        recruiterSignal: 'Shows end-to-end systems integration across mechanics, electronics, and code.',
      },
    ],
    hackathons: [
      {
        id: 'hw-h1',
        name: 'Smart India Hackathon — Hardware Edition',
        organizer: 'Ministry of Education',
        cadence: 'Annual',
        beginnerFriendly: true,
        format: 'National Prototype Finals',
        whyJoin: 'Teams build physical prototypes at nodal centers with industrial mentorship.',
        url: 'https://www.sih.gov.in/',
      },
      {
        id: 'hw-h2',
        name: 'IEEE & University Robotics Challenges',
        organizer: 'IEEE Student Chapters',
        cadence: 'Seasonal',
        beginnerFriendly: true,
        format: 'Campus Arena',
        whyJoin: 'Hands-on testing against real physics, battery limits, and competition pressure.',
        url: 'https://www.ieee.org/',
      },
    ],
    internshipPortals: [
      { name: 'NPTEL / IIT Research Internships', focus: 'Summer faculty-mentored hardware & robotics labs', url: 'https://nptel.ac.in/' },
      { name: 'Wellfound Hardware & Robotics Startups', focus: 'Drones, EV, medtech, and IoT startups', url: 'https://wellfound.com/jobs' },
      { name: 'LinkedIn Embedded & VLSI Openings', focus: 'Semiconductor & automotive embedded roles', url: 'https://www.linkedin.com/jobs/' },
    ],
    firstJobMilestone: '2 documented hardware/firmware repos with demo videos + 1 clean KiCad PCB layout + strong C pointers mastery.',
  },
  media: {
    id: 'media',
    title: 'Technical Writing, Media & DevRel',
    shortTitle: 'Writing & DevRel',
    tagline: 'Explain complex tech clearly through docs, tutorials, video, and community.',
    dayInLife:
      'Test new tools, write clear step-by-step guides, record crisp product walkthroughs, answer developer questions, and turn user feedback into better documentation.',
    fortyEightHourTest:
      'Learn one beginner tool or concept you struggled with last month and write an ultra-clear 800-word tutorial that fixes every confusion point.',
    entryRoles: ['Technical Writer Intern', 'Developer Relations Intern', 'Content & Product Marketer', 'Documentation Engineer'],
    recommendedStreamsAfter10: ['Humanities, Commerce, or Science (paired with strong writing + tech curiosity)'],
    courses: [
      {
        id: 'med-c1',
        order: 1,
        title: 'Technical Writing One & Two',
        provider: 'Google Developers',
        durationWeeks: 2,
        cost: 'Free',
        outcome: 'Eliminate jargon, structure tutorials, and write crisp active-voice engineering prose.',
        url: 'https://developers.google.com/tech-writing',
      },
      {
        id: 'med-c2',
        order: 2,
        title: 'Docs-as-Code: Markdown, Git & OpenAPI',
        provider: 'Write the Docs + GitHub Skills',
        durationWeeks: 3,
        cost: 'Free',
        outcome: 'Manage documentation via pull requests just like software engineering teams.',
        url: 'https://www.writethedocs.org/guide/',
      },
      {
        id: 'med-c3',
        order: 3,
        title: 'CS50x Concepts + Interactive Demo Building',
        provider: 'Harvard CS50 / freeCodeCamp',
        durationWeeks: 4,
        cost: 'Free',
        outcome: 'Understand APIs, web basics, and code samples deeply enough to verify everything you write.',
        url: 'https://cs50.harvard.edu/x/',
      },
    ],
    skills: [
      { id: 'med-s1', name: 'Structured Explanatory Writing', tier: 'Foundation', estimatedWeeks: 2, whyItMatters: 'Clear thinking on paper is rare and immediately visible.' },
      { id: 'med-s2', name: 'Markdown, Git & Docs Pull Requests', tier: 'Core Tool', estimatedWeeks: 2, whyItMatters: 'Lets you contribute directly to open-source and company docs.' },
      { id: 'med-s3', name: 'API Testing & Code Sample Verification', tier: 'Core Tool', estimatedWeeks: 3, whyItMatters: 'Great technical writers test every command before publishing.' },
      { id: 'med-s4', name: 'Visual Diagramming & Short Walkthrough Videos', tier: 'Core Tool', estimatedWeeks: 2, whyItMatters: 'One clean diagram replaces five dense paragraphs.' },
      { id: 'med-s5', name: 'Community Onboarding & Workshop Hosting', tier: 'Differentiator', estimatedWeeks: 3, whyItMatters: 'Opens Developer Advocate and Product Marketing paths.' },
    ],
    projects: [
      {
        id: 'med-p1',
        tier: 'Starter',
        title: '3 Beginner-Friendly Technical Tutorials',
        buildTime: '1–2 weeks',
        summary: 'Publish 3 tested step-by-step guides solving real beginner setup headaches.',
        deliverables: ['3 published articles (Dev.to / Hashnode / personal site)', 'Tested working code snippets', 'Clean diagrams'],
        tools: ['Markdown', 'Excalidraw', 'GitHub'],
        recruiterSignal: 'Gives hiring managers immediate proof of your writing clarity.',
      },
      {
        id: 'med-p2',
        tier: 'Intermediate',
        title: 'Open-Source Documentation Upgrade PR',
        buildTime: '2 weeks',
        summary: 'Find an active open-source tool with confusing setup docs, test it locally, and submit merged doc PRs.',
        deliverables: ['2+ merged GitHub pull requests', 'Before/after readability summary'],
        tools: ['Git', 'GitHub', 'Markdown / MDX'],
        recruiterSignal: 'Shows you can navigate real engineering codebases and review feedback.',
      },
      {
        id: 'med-p3',
        tier: 'Capstone',
        title: 'Interactive Quickstart Hub for an API or Tool',
        buildTime: '3–4 weeks',
        summary: 'Build a clean micro-site featuring quickstart guide, interactive request examples, and 2-minute video demo.',
        deliverables: ['Live docs site', 'API reference walkthrough', 'Short screen-recorded tutorial'],
        tools: ['Docusaurus / VitePress', 'OpenAPI', 'Screen Studio / OBS'],
        recruiterSignal: 'Proves senior-level documentation craft rare among entry-level applicants.',
      },
    ],
    hackathons: [
      {
        id: 'med-h1',
        name: 'Google Season of Docs (Community Prep)',
        organizer: 'Google Open Source',
        cadence: 'Annual',
        beginnerFriendly: true,
        format: 'Open-Source Organizations',
        whyJoin: 'Follow active orgs early to build high-impact documentation contributions.',
        url: 'https://developers.google.com/season-of-docs',
      },
      {
        id: 'med-h2',
        name: 'Devpost & Hashnode Writing Hackathons',
        organizer: 'Hashnode / Dev.to',
        cadence: 'Quarterly',
        beginnerFriendly: true,
        format: 'Online Global',
        whyJoin: 'Ship a small demo + write the clearest companion guide to win visibility.',
        url: 'https://hashnode.com/',
      },
    ],
    internshipPortals: [
      { name: 'Outreachy (Documentation & Community Tracks)', focus: 'Paid remote internships in open source', url: 'https://www.outreachy.org/' },
      { name: 'Write the Docs Job Board', focus: 'Curated technical writing & docs engineering roles', url: 'https://www.writethedocs.org/jobs/' },
      { name: 'Wellfound Developer Relations / Content', focus: 'Developer-tool startups hiring writers & advocates', url: 'https://wellfound.com/jobs' },
    ],
    firstJobMilestone: '5 published tested tutorials + 2 merged open-source docs PRs + 1 clean personal portfolio hub.',
  },
};

export const OPPORTUNITIES_DATA: OpportunityItem[] = [
  {
    id: 'opp-1',
    title: 'Major League Hacking (MLH) Student Season',
    platform: 'MLH',
    category: 'Hackathons',
    tracks: ['swe', 'data', 'design', 'hardware'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'Global Online & Campus',
    cadence: 'Every Weekend',
    description: 'Beginner-safe student hackathons with starter workshops, teammate matching, and mentors.',
    actionLabel: 'Browse Events',
    url: 'https://mlh.io/seasons/2026/events',
  },
  {
    id: 'opp-2',
    title: 'Smart India Hackathon (SIH)',
    platform: 'Ministry of Education',
    category: 'Hackathons',
    tracks: ['swe', 'data', 'hardware', 'design'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'National Team Challenge',
    cadence: 'Annual (Aug–Dec)',
    description: 'Solve real government and industry problem statements in 6-person student teams.',
    actionLabel: 'View Problem Statements',
    url: 'https://www.sih.gov.in/',
  },
  {
    id: 'opp-3',
    title: 'Devpost Open Student Hackathons',
    platform: 'Devpost',
    category: 'Hackathons',
    tracks: ['swe', 'data', 'design', 'finance', 'media'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'Online Global',
    cadence: 'Year-round',
    description: 'Searchable directory of weekend hackathons filtered by theme, beginner track, and stack.',
    actionLabel: 'Explore Hackathons',
    url: 'https://devpost.com/hackathons',
  },
  {
    id: 'opp-4',
    title: 'Kaggle Getting Started & Tabular Series',
    platform: 'Kaggle',
    category: 'Hackathons',
    tracks: ['data'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'Online Solo or Team',
    cadence: 'Monthly',
    description: 'Practice data cleaning, modeling, and benchmarking with real public datasets.',
    actionLabel: 'Join Competition',
    url: 'https://www.kaggle.com/competitions',
  },
  {
    id: 'opp-5',
    title: 'NASA International Space Apps Challenge',
    platform: 'NASA',
    category: 'Hackathons',
    tracks: ['swe', 'data', 'design', 'hardware', 'media'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'Global Hybrid',
    cadence: 'Annual (October)',
    description: '48-hour global challenge welcoming coders, designers, storytellers, and scientists.',
    actionLabel: 'See Challenges',
    url: 'https://www.spaceappschallenge.org/',
  },
  {
    id: 'opp-6',
    title: 'Google Summer of Code (GSoC)',
    platform: 'Google Open Source',
    category: 'Internships',
    tracks: ['swe', 'data', 'hardware', 'media'],
    beginnerFriendly: false,
    cost: 'Paid Stipend',
    format: 'Remote Global (12 wks)',
    cadence: 'Annual (Jan–May apps)',
    description: 'Mentored open-source coding summer program with global organizations and stipends.',
    actionLabel: 'Explore Orgs',
    url: 'https://summerofcode.withgoogle.com/',
  },
  {
    id: 'opp-7',
    title: 'Outreachy Paid Remote Internships',
    platform: 'Outreachy',
    category: 'Internships',
    tracks: ['swe', 'data', 'design', 'media'],
    beginnerFriendly: true,
    cost: 'Paid Stipend',
    format: 'Remote Global (3 mos)',
    cadence: 'Twice Yearly',
    description: 'Supports underrepresented newcomers in open-source engineering, UX, data, and documentation.',
    actionLabel: 'Check Eligibility',
    url: 'https://www.outreachy.org/',
  },
  {
    id: 'opp-8',
    title: 'Unstop Student Internships & Case Hiring',
    platform: 'Unstop',
    category: 'Internships',
    tracks: ['swe', 'data', 'design', 'finance'],
    beginnerFriendly: true,
    cost: 'Free to Apply',
    format: 'Campus & Online',
    cadence: 'Rolling Daily',
    description: 'Unified hub for corporate case challenges, hackathons, and pre-placement internships.',
    actionLabel: 'Find Internships',
    url: 'https://unstop.com/internships',
  },
  {
    id: 'opp-9',
    title: 'Internshala Verified Student Internships',
    platform: 'Internshala',
    category: 'Internships',
    tracks: ['swe', 'data', 'design', 'finance', 'media', 'hardware'],
    beginnerFriendly: true,
    cost: 'Free to Apply',
    format: 'Remote & On-site',
    cadence: 'Rolling Daily',
    description: 'Entry-friendly internships across web dev, analytics, design, finance, and content.',
    actionLabel: 'Browse Roles',
    url: 'https://internshala.com/internships/',
  },
  {
    id: 'opp-10',
    title: 'Harvard CS50x & CS50 Python',
    platform: 'Harvard / edX',
    category: 'Courses & Fellowships',
    tracks: ['swe', 'data', 'hardware'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'Self-Paced Online',
    cadence: 'Open Always',
    description: 'World-class computer science foundation taught from first principles with real problem sets.',
    actionLabel: 'Start Learning',
    url: 'https://cs50.harvard.edu/x/',
  },
  {
    id: 'opp-11',
    title: 'NPTEL Certified University Courses',
    platform: 'IITs & IISc',
    category: 'Courses & Fellowships',
    tracks: ['swe', 'data', 'hardware', 'finance'],
    beginnerFriendly: true,
    cost: 'Free to Learn',
    format: 'Online Video + Weekly Assignments',
    cadence: 'Jan & Jul Semesters',
    description: 'Rigorous university-level engineering, math, embedded, and management courses.',
    actionLabel: 'View Catalog',
    url: 'https://nptel.ac.in/',
  },
  {
    id: 'opp-12',
    title: 'roadmap.sh Interactive Skill Maps',
    platform: 'roadmap.sh',
    category: 'Courses & Fellowships',
    tracks: ['swe', 'data', 'design'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'Interactive Guides',
    cadence: 'Open Always',
    description: 'Community-vetted visual learning order for frontend, backend, data, and UX roles.',
    actionLabel: 'Open Roadmaps',
    url: 'https://roadmap.sh/',
  },
  {
    id: 'opp-13',
    title: 'Wellfound Startup Jobs & Internships',
    platform: 'Wellfound',
    category: 'First Job Portals',
    tracks: ['swe', 'data', 'design', 'finance', 'hardware', 'media'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'Direct Founder Contact',
    cadence: 'Rolling Daily',
    description: 'Apply directly to hiring managers and founders with transparent salary and equity ranges.',
    actionLabel: 'View Openings',
    url: 'https://wellfound.com/jobs',
  },
  {
    id: 'opp-14',
    title: 'Y Combinator Work at a Startup',
    platform: 'Y Combinator',
    category: 'First Job Portals',
    tracks: ['swe', 'data', 'design', 'finance'],
    beginnerFriendly: false,
    cost: 'Free',
    format: 'Single Profile Application',
    cadence: 'Rolling Daily',
    description: 'Create one strong project-backed profile to reach hundreds of vetted YC startups.',
    actionLabel: 'Browse Startups',
    url: 'https://www.workatastartup.com/',
  },
  {
    id: 'opp-15',
    title: 'LinkedIn Jobs (Entry & Internship Filter)',
    platform: 'LinkedIn',
    category: 'First Job Portals',
    tracks: ['swe', 'data', 'design', 'finance', 'hardware', 'media'],
    beginnerFriendly: true,
    cost: 'Free',
    format: 'Global & Local Listings',
    cadence: 'Rolling Daily',
    description: 'Use "Experience Level: Internship / Entry Level" + "Past 24 Hours" to apply early.',
    actionLabel: 'Open Job Search',
    url: 'https://www.linkedin.com/jobs/',
  },
];

export const RESUME_AUDIT_ITEMS = [
  { id: 'ra-1', text: 'One clean single-page layout (PDF, searchable text, zero progress-bar graphics)' },
  { id: 'ra-2', text: 'Top section includes GitHub / Portfolio / LinkedIn clickable URLs that actually open' },
  { id: 'ra-3', text: 'Every listed project has a 1-line problem statement, tech/tools used, and a live link or demo video' },
  { id: 'ra-4', text: 'Bullet points start with action verbs and show concrete outcomes (users, speed, tests, or scope)' },
  { id: 'ra-5', text: 'Skills section only lists tools you can comfortably answer basic questions about' },
  { id: 'ra-6', text: 'Zero typos, consistent date formatting, and exported filename like Firstname_Lastname_Resume.pdf' },
  { id: 'ra-7', text: 'README.md on top 2 GitHub projects includes screenshots, setup steps, and architecture notes' },
  { id: 'ra-8', text: 'Prepared a crisp 60-second spoken explanation for your strongest project' },
];

export const INTERVIEW_TIMELINE = [
  {
    week: 'Week 1',
    title: 'Proof & Polish',
    focus: 'Audit your 1-page resume, clean up your top 2 GitHub/portfolio links, and fix broken live demos.',
  },
  {
    week: 'Week 2',
    title: 'Core Fundamentals',
    focus: 'Practice core track questions daily (45 mins/day) plus write out clear answers for 5 behavioral stories.',
  },
  {
    week: 'Week 3',
    title: 'Targeted Applications & Cold Outreach',
    focus: 'Apply within 24 hours of job postings and send 10 personalized short notes to hiring managers or alumni.',
  },
  {
    week: 'Week 4',
    title: 'Mock Walkthroughs & Iteration',
    focus: 'Record yourself explaining your projects out loud, refine weak spots, and follow up politely on Week 3 outreach.',
  },
];

export const OUTREACH_TEMPLATES: OutreachTemplate[] = [
  {
    id: 'tpl-cold',
    title: 'Direct Internship Cold Email',
    audience: 'Startup Founders / Engineering & Design Leads',
    subject: 'Student builder interested in {role} — built {project}',
    body: `Hi [Hiring Lead Name],

I noticed [Company Name] is working on [specific product detail you genuinely looked at]. I'm {name}, a student focusing on {role}.

Recently I built {project}, where I [1-sentence concrete result or technical/design problem you solved]. You can see the live demo here: [Link].

If you have room for a curious intern who learns fast and ships reliably, I'd love 10 minutes to share how I could help your team this semester. My 1-page resume is attached.

Best,
{name}`,
  },
  {
    id: 'tpl-alumni',
    title: 'Short Alumni / Senior LinkedIn Note',
    audience: 'College Alumni or Engineers in Your Target Field',
    subject: 'Quick question from a student exploring {role}',
    body: `Hi [Name], I'm {name}, currently studying and building projects toward {role}. I read about your work at [Company] and really admired your path. I recently shipped {project} — if you ever have 5 minutes, I'd be grateful for one piece of honest feedback on my portfolio or what helped you land your first break.`,
  },
  {
    id: 'tpl-hackathon',
    title: 'Hackathon Teammate Pitch',
    audience: 'Hackathon Discord / Campus Group',
    subject: 'Looking for 1–2 teammates for upcoming weekend hackathon',
    body: `Hey everyone! I'm {name} focusing on {role}. Recently built {project}. Looking to team up with 1–2 builders (ideally complementing backend/frontend/design) for this weekend's hackathon. My goal is to keep scope realistic, ship a clean working demo by Sunday morning, and have fun. DM me if you'd like to brainstorm!`,
  },
];
