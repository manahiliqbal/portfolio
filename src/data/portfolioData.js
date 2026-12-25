export const hero = {
  role: 'AI Engineer',
  name: 'Manahil',
  nameLast: 'Iqbal',
  tagline:
    'I build RAG pipelines and agentic workflows',
  bio:
    'I’m an AI engineer at PureLogics in Lahore, and I like shipping systems that work and that people actually enjoy using.',
  resumeUrl: '/Manahil_Iqbal_Resume.pdf',
  highlights: [
    { label: 'Education', value: 'BS CS · PUCIT · 3.96 CGPA · Gold Medalist' },
    { label: 'Focus', value: 'RAG, multi-agent AI & evaluation' },
    { label: 'Availability', value: 'Open to opportunities' },
    { label: 'Location', value: 'Lahore, Pakistan' },
  ],
  contacts: [
    {
      icon: 'mail',
      label: 'Email',
      value: 'manahiliqbal0511@gmail.com',
      href: 'mailto:manahiliqbal0511@gmail.com',
    },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/manahil-iqbal',
      href: 'https://www.linkedin.com/in/manahil-iqbal',
    },
    {
      icon: 'github',
      label: 'GitHub',
      value: 'github.com/manahiliqbal',
      href: 'https://github.com/manahiliqbal',
    },
    { icon: 'map', label: 'Location', value: 'Lahore, Pakistan' },
  ],
};

export const heroStats = [
  { value: '15.1×', label: 'faster test writing with AI', note: 'ElixirIQ · 3 s vs 52 s' },
  { value: '61→89%', label: 'legal-question routing accuracy', note: 'LegalBreeze · 18-question eval' },
  { value: '119', label: 'automated tests in under four weeks', note: 'Law firm automation' },
  { value: '3.96', label: 'CGPA in Computer Science', note: 'PUCIT · Gold Medalist' },
]

export const heroMilestone = 'Intern → Associate → AI Engineer in 15 months';

export const about = {
  title: 'About me',
  subtitle: 'What I work on and how I like to build.',
  paragraphs: [
    'I build AI systems that ship: retrieval pipelines, agent workflows, and the backends that keep them running. I care about making complex tools feel simple for the people using them.',
    'At PureLogics I’m the main engineer working with the product owner on ElixirIQ, an AI test management platform: I gather requirements, turn them into features, and build them — including its multi-agent Swarm flow. I’ve also made LegalBreeze, a legal-research assistant, more reliable and measurable, and worked directly with a US law firm client on their AI automation platform.',
    'Before that I interned at IREG-IT, TA’d 300+ students at PUCIT, and built projects where usability mattered as much as the metrics.'
  ],
  focus: [
    'RAG & vector search',
    'Multi-agent LLM workflows',
    'LLM evaluation & benchmarking',
    'Python backends (Django, Flask, Fast API)',
    'LLM features that feel human-friendly',
  ],
};

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export const sectionCopy = {
  skills: {
    subtitle: 'What I reach for across AI and full-stack work.',
  },
  experience: {
    subtitle: 'Roles where I built and shipped AI systems with product owners and clients.',
  },
  work: {
    subtitle: 'Three systems I built with product owners and clients, and the numbers behind them.',
  },
  sideProjects: {
    title: 'More projects',
  },
  services: {
    subtitle: 'Available for freelance and contract work. Each service is backed by something I’ve already shipped.',
  },
  credentials: {
    subtitle: 'Degree and courses.',
  },
  life: {
    subtitle: 'Hobbies and small details that don’t fit on a résumé.',
  },
  education: {
    subtitle: 'Degree.',
  },
  certifications: {
    subtitle: 'Courses and credentials.',
  },
  contact: {
    invite: 'Let’s build something that actually works.',
    intro:
      'Whether it’s a role, a freelance project or a question about RAG, agents or evaluation, I’d love to hear what you’re working on.',
    reasons: ['Full-time AI engineering roles', 'Freelance & contract projects', 'Collaborations & conversations'],
    location: 'Lahore, Pakistan · UTC+5',
    headline: 'Get in touch',
    subtext:
      'Open to roles, collaborations, and thoughtful conversations. Email is the fastest way to reach me.',
    email: 'manahiliqbal0511@gmail.com',
  },
};

export const skillClusters = [
  {
    label: 'Languages',
    skills: ['Python', 'JavaScript', 'C++', 'Java', 'SQL'],
  },
  {
    label: 'Backend & frameworks',
    skills: ['Django', 'FastAPI', 'Flask', 'Node.js', 'React', 'Tailwind CSS', 'SQLAlchemy', 'PostgreSQL', 'MongoDB', 'SQLite', 'Oracle'],
  },
  {
    label: 'AI / ML',
    skills: [
      'LangChain',
      'OpenAI API',
      'Gemini API',
      'MCP',
      'Hugging Face',
      'TensorFlow',
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'Matplotlib',
    ],
  },
  {
    label: 'Vector DBs & RAG',
    skills: ['Chroma DB', 'Qdrant', 'FAISS', 'SBERT'],
  },
  {
    label: 'Automation & integrations',
    skills: ['Playwright', 'Playwright MCP', 'Stripe', 'Jira Cloud & Forge', 'Microsoft Graph', 'Google Sheets API', 'Webhooks'],
  },
  {
    label: 'Developer tools',
    skills: ['Git', 'GitHub', 'Jira', 'Bitbucket', 'Docker', 'AWS (S3, EC2)', 'Postman', 'pytest', 'Claude Code'],
  },
];

export const experience = [
  {
    org: 'PureLogics',
    period: 'Mar 2025 – Present',
    location: 'Lahore, Pakistan',
    roles: [
      {
        title: 'AI Engineer',
        period: 'June 2026 – Present',
        points: [
          [
            'Built ElixirIQ’s Swarm multi-agent testing flow, chaining a requirement-analysis agent, a test-generation agent, a Playwright execution agent and a reporting agent; AI execution matches human pass/fail verdicts on ',
            { stat: '91.2%' },
            ' of compared test cases.',
          ],
          [
            'Re-architected web-search routing for LegalBreeze, a legal-research RAG platform, with an LLM query classifier and keyword safety net, raising routing accuracy from ',
            { stat: '61% to 89%' },
            ' and cutting missed research triggers from 6 to 0.',
          ],
          [
            'Built an LLM evaluation harness measuring cost, latency, citations and task compliance, with blind A/B grading for attorney review; benchmarked two GPT models on 48 legal questions to inform an upgrade decision.',
          ],
          [
            'Worked directly with a US law firm client on requirements, and built the alerting and stuck-email recovery layer for their AI platform that reads court emails and bills case fees automatically.',
          ],
        ],
        stack: ['Multi-agent', 'RAG', 'LLM evaluation', 'FastAPI', 'PostgreSQL'],
      },
      {
        title: 'Associate AI Engineer',
        period: 'Jul 2025 – Jun 2026',
        points: [
          [
            'Led backend and AI development of ElixirIQ as the main engineer working with the product owner; used by internal QA teams to create ',
            { stat: '6,854' },
            ' test cases and run 5,972 executions across 25+ projects.',
          ],
          [
            'Led AI test case generation, which writes test cases ',
            { stat: '15.1×' },
            ' faster than manual, with 97% of reviewed cases approved without edits.',
          ],
          ['Built Stripe billing (subscriptions, AI credits, top-ups, seats) and two-way Jira Cloud sync with a Jira Forge plugin backend.'],
        ],
        stack: ['Django', 'React', 'LLMs', 'Stripe', 'Jira', 'ChromaDB'],
      },
      {
        title: 'AI Engineer Intern',
        period: 'Mar 2025 – Jun 2025',
        points: [
          [
            'Built TestCraft AI, which embeds codebases into Qdrant to map requirements to code and flag implementation gaps; it later became the foundation of ElixirIQ’s test generation.',
          ],
        ],
        stack: ['OpenAI API', 'Flask', 'Qdrant'],
      },
    ],
  },
  {
    org: 'IREG-IT',
    location: 'Lahore, Pakistan',
    roles: [
      {
        title: 'Software Engineer Intern',
        period: 'Jul 2024 – Aug 2024',
        points: [
          [
            'Co-developed Mail Merge, a Google Sheets add-on using Google Apps Script and PostgreSQL, reducing manual email scheduling effort by over ',
            { stat: '70%' },
            '.',
          ],
        ],
        stack: ['Google Apps Script', 'PostgreSQL'],
      },
    ],
  },
  {
    org: 'PUCIT',
    location: 'Lahore, Pakistan',
    roles: [
      {
        title: 'Teaching Assistant',
        period: 'Sep 2023 – Jun 2025',
        points: [
          [
            'Mentored ',
            { stat: '300+' },
            ' students across Computer Vision, OOP, Digital Logic Design, and Calculus lab courses.',
          ],
        ],
      },
    ],
  },
];

export const caseStudies = [
  {
    id: 'elixiriq',
    name: 'ElixirIQ',
    badge: 'In production',
    kicker: 'AI test management platform · PureLogics',
    role: 'Main engineer, working directly with the product owner',
    problem:
      'QA can’t keep up with AI-assisted development: test cases are written slowly, by hand, against requirements that are often vague.',
    built: [
      'The Swarm multi-agent flow: requirement analysis, test generation, browser execution and reporting agents',
      'Requirement analysis that grades complexity, flags ambiguous wording and proposes assumptions for a person to approve',
      'Stripe billing (plans, AI credits, seats) and two-way Jira Cloud sync with a Jira Forge plugin',
      'The dashboards that measure AI output against human QA work',
    ],
    metrics: [
      { value: '15.1×', label: 'faster test writing' },
      { value: '97%', label: 'approved without edits' },
      { value: '91.2%', label: 'agreement with human verdicts' },
    ],
    diagram: {
      caption: 'The Swarm flow',
      steps: [
        { label: 'Requirement analysis', sub: 'grades complexity, flags ambiguity' },
        { label: 'Test generation', sub: '~3 s per test case' },
        { label: 'Execution', sub: 'runs in a real browser' },
        { label: 'Reporting', sub: 'met & missed requirements' },
      ],
    },
    tags: ['Multi-agent', 'Django', 'React', 'Playwright', 'ChromaDB', 'Stripe', 'Jira'],
    links: { live: 'https://elixiriq.co' },
  },
  {
    id: 'legalbreeze',
    name: 'LegalBreeze',
    badge: 'Client project',
    kicker: 'Legal-research assistant for Arizona law',
    role: 'AI engineer on the answer engine',
    problem:
      'Answers have to rest on real statutes, and the system has to know when its statute-only corpus can’t answer a federal or case-law question.',
    built: [
      'An LLM query classifier that decides when to search the web, with keyword rules kept as a safety net',
      'Web research limited to trusted legal sources, linking only URLs that were actually retrieved',
      'Statute scope checks and citation verification with Low / Medium / High confidence',
      'An audit of the 69,490-chunk knowledge base that found ~1% non-statute content, including entries hijacking answers',
      'An evaluation harness comparing models on cost, latency, citations and task compliance',
    ],
    metrics: [
      { value: '61→89%', label: 'routing accuracy' },
      { value: '6 → 0', label: 'missed research triggers' },
      { value: '69,490', label: 'statute chunks audited' },
    ],
    diagram: {
      caption: 'How a question is routed',
      steps: [
        { label: 'Question', sub: 'from the user' },
        { label: 'Classifier', sub: 'intent, jurisdiction, case law?' },
        { parallel: [{ label: 'Statute search' }, { label: 'Legal web search' }] },
        { label: 'Cited answer', sub: 'verified citations only' },
      ],
    },
    tags: ['RAG', 'FAISS', 'OpenAI', 'LLM evaluation', 'Django'],
    links: { live: 'https://legalbreeze.com' },
  },
  {
    id: 'lawfirm',
    name: 'Law Firm AI Automation',
    badge: 'Client project',
    kicker: 'Court-email processing and automatic billing for a US law firm',
    role: 'Client-facing backend engineer',
    problem:
      'The firm’s platform reads court emails with AI and bills fees to each case automatically, but when something failed, nobody was told.',
    built: [
      'An alert system covering 11 event types, one alert per problem and capped to avoid flooding inboxes',
      'A recovery job that retries stuck court emails and flags old ones for staff review',
      'Role-based dashboard APIs for billing, review queues and mailbox health',
      'An access-control fix, plus requirements and handoff docs worked out directly with the client',
    ],
    metrics: [
      { value: '11', label: 'alert event types' },
      { value: '119', label: 'automated tests added' },
      { value: '4 wks', label: 'from a new codebase to release' },
    ],
    diagram: {
      caption: 'Where my work sits',
      steps: [
        { label: 'Court email', sub: 'arrives in the mailbox' },
        { label: 'AI reading', sub: 'hearings, deadlines, fees' },
        { label: 'Case + billing', sub: 'saved to the right case' },
        { label: 'Alerts & recovery', sub: 'nothing fails silently', mine: true },
      ],
    },
    tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Microsoft Graph', 'Snowflake'],
    links: {},
  },
];

export const projects = [
  {
    name: 'Eunoia',
    badge: 'Final year project',
    body: 'AI-driven mental health platform with a RAG chatbot built on Gemini, Chroma DB and SBERT; full-stack in React and Flask.',
    impact: '90% response accuracy',
    tags: ['RAG', 'Gemini', 'React', 'Flask'],
    links: { github: 'https://github.com/eunoia-mazz/eunoia-app' },
  },
  {
    name: 'TestCraft AI',
    body: 'Matches a codebase against its requirements with vector search and surfaces coverage gaps automatically.',
    impact: 'Became the foundation of ElixirIQ’s test generation',
    tags: ['OpenAI', 'Qdrant', 'Flask'],
    links: {
      github: 'https://github.com/manahiliqbal/Automated-test-case-generator',
      demo: 'https://www.loom.com/share/2f409db63e2b4eb28a9bed7ba9a6921e',
    },
  },
  {
    name: 'Study Sage',
    body: 'Study companion for context-aware Q&A over PDFs, summaries, voice interaction and flashcards.',
    impact: '35% less study time',
    tags: ['LangChain', 'Gemini', 'FAISS', 'Flask'],
    links: {
      github: 'https://github.com/manahiliqbal/study-sage',
      demo: 'https://www.loom.com/share/9b8798caea4845b09f2fa57c3f86d9e1',
    },
  },
  {
    name: 'AIris',
    body: 'Real-time virtual contact lens try-on through the webcam, using MediaPipe FaceMesh and OpenCV to place realistic overlays.',
    impact: 'Real-time computer vision in the browser',
    tags: ['React', 'MediaPipe', 'OpenCV'],
    links: {},
  },
];

export const services = [
  {
    title: 'RAG chatbots & knowledge assistants',
    pitch: 'Assistants that answer from your own documents and show where each answer came from, with an evaluation set so you can see the quality.',
    proof: 'LegalBreeze',
  },
  {
    title: 'AI workflow automation & agents',
    pitch: 'Connect the tools your team already uses and add AI where judgment is needed — with alerts and recovery so nothing fails silently.',
    proof: 'Law firm automation',
  },
  {
    title: 'AI-powered QA & test automation',
    pitch: 'AI test generation and browser test runs so QA keeps pace with development, measured against your own testers.',
    proof: 'ElixirIQ',
  },
  {
    title: 'Full-stack apps with AI built in',
    pitch: 'From an MVP to an AI feature in an existing product: React front end, Python back end, billing and deployment.',
    proof: 'ElixirIQ · Eunoia',
  },
];

export const education = {
  school: 'Punjab University College of Information Technology (PUCIT)',
  degree: 'Bachelor of Science in Computer Science',
  period: 'December 2021 – June 2025',
  gpa: '3.96 / 4.0',
  honors: 'Gold Medalist',
};

export const certifications = [
  { course: 'Introduction to Model Context Protocol', provider: 'Anthropic', url: 'https://verify.skilljar.com/c/x8njyw7j3wzp' },
  { course: 'Introduction to Agent Skills', provider: 'Anthropic', url: 'https://verify.skilljar.com/c/a7hv9xm4ytn8' },
  { course: 'Claude Code in Action', provider: 'Anthropic', url: 'https://verify.skilljar.com/c/3vmqhd3zuq94' },
  { course: 'Building with the Claude API', provider: 'Anthropic', url: 'https://verify.skilljar.com/c/8h43bphct6rv' },
  { course: 'LangChain for LLM Application Development', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/accomplishments/f0994e5a-a6fb-481b-b032-faaffde8d6da' },
  { course: 'Multimodal RAG using Vertex AI', provider: 'Google Cloud', url: 'https://www.coursera.org/account/accomplishments/verify/MVJON0Y6TOPY' },
  { course: 'Building AI Agents with Google ADK', provider: 'DataCamp', url: 'https://www.datacamp.com/statement-of-accomplishment/course/15f72a58f1e16fd55985c396408a6e53ac8657b0?raw=1' },
  { course: 'Advanced RAG Applications with Vector Databases', provider: 'LinkedIn Learning', url: 'https://www.linkedin.com/learning/certificates/078b97a9d9f358df065bed8e18790f76f05c5bb867778c29803a469a1418292c' },
  { course: 'Supervised Machine Learning', provider: 'DeepLearning.AI', url: 'https://www.coursera.org/account/accomplishments/verify/QL2GXNHA2F3F' },
  { course: 'AI Agents using RAG and LangChain', provider: 'IBM', url: 'https://www.coursera.org/account/accomplishments/verify/OI6T2DM3MYKV' },
];

export const human = {
  title: 'Off the clock',
  subtitle: 'A bit of the person behind the work.',
  intro:
    'When I’m not in code, I’m usually painting, gaming, cooking, or listening to music — introverted by default, warmer once you’re in.',
  currently: [
    { emoji: '🍵', label: 'Drink of choice', value: 'Matcha — honey, vanilla' },
    { emoji: '🎨', label: 'Hobbies', value: 'Art, gaming, music, crafting' },
    { emoji: '☕', label: 'Also', value: 'Tea or coffee — non-negotiable most days' },
  ],
  loves: [
    'Animated films (yes, I cry)',
    'Sketching and co-op games',
    'Trying new recipes without a strict plan',
  ],
};
