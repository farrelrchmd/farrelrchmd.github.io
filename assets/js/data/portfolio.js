/**
 * Single source of truth for all portfolio content.
 * Editing this file is the only thing required to update the site.
 */

export const profile = Object.freeze({
  name: 'Farrel Rachmadi',
  initials: 'FR',
  title: 'Data & AI Analyst',
  badge: 'Aspiring AI Architect & AI Engineer',
  roles: ['Data Analyst', 'Business Intelligence', 'AI Automation', 'Applied AI'],
  summary:
    'Final-year Information Science student who turns raw data into decisions — automating ' +
    'financial workflows in Excel and n8n, building Power BI dashboards, and exploring applied ' +
    'AI through large language models and NLP. Grounded in accounting and government finance, ' +
    'with growing fluency in Python and machine learning fundamentals.',
  email: 'rachmadifarrel@gmail.com',
  location: 'Jakarta, Indonesia',
});

export const ledger = Object.freeze([
  { value: '3.77', label: 'GPA / 4.00' },
  { value: '02', label: 'Certifications' },
  { value: '05', label: 'Projects' },
  { value: '04', label: 'Internships' },
]);

export const about = Object.freeze({
  heading: 'Who I Am',
  paragraphs: [
    "I'm Farrel Rachmadi, an Information Science student with a strong interest in transforming " +
      'data into actionable insight. My experience across government finance, enterprise systems, ' +
      'and technology-driven environments has shaped how I connect raw data with real business ' +
      'decisions — and increasingly, with applied AI tools like large language models.',
    'I’m particularly interested in building analytical systems that improve efficiency — ' +
      'ranging from workflow automation and dashboard development to leading structured, ' +
      'data-driven initiatives. With a foundation in accounting and data analysis, I bring ' +
      'financial discipline and structured thinking into every project.',
    'Beyond tools and frameworks, I value understanding context. I believe meaningful solutions ' +
      'come from knowing not only <em>what</em> the data says, but <em>why</em> it matters.',
  ],
  quote: {
    text:
      'God grant me the grace to accept the things I cannot change, the courage to change the ' +
      'things I can, and the wisdom to know the difference.',
    cite: 'Personal motto',
  },
});

export const pillars = Object.freeze([
  {
    icon: 'compass',
    title: 'My Approach',
    body:
      'I begin by deeply understanding the problem before designing solutions. My approach ' +
      'balances structured analysis with creative thinking — ensuring insights are both ' +
      'accurate and actionable.',
    points: [
      'Data-driven decision making',
      'Structured problem solving',
      'Clear analytical storytelling',
      'Iterative improvement',
    ],
  },
  {
    icon: 'scales',
    title: 'My Values',
    body:
      'I value integrity, accountability, and collaboration. Quality matters more than speed, ' +
      'and learning from mistakes is essential for sustainable growth.',
    points: [
      'Integrity & transparency',
      'Collaborative mindset',
      'Lifelong learning',
      'Outcome-oriented work',
    ],
  },
  {
    icon: 'target',
    title: 'My Goals',
    body:
      'I aspire to become a data professional capable of leading analytical initiatives and ' +
      'driving business transformation through technology and insights.',
    points: [
      'Advance analytics expertise',
      'Build scalable data solutions',
      'Lead impactful projects',
      'Mentor future analysts',
    ],
  },
]);

export const education = Object.freeze([
  {
    institution: 'Universitas Pembangunan Nasional Veteran Jakarta',
    credential: 'Bachelor of Information Science',
    meta: '2023 – Present · GPA 3.77 / 4.00',
  },
  {
    institution: 'SMKN 47 Jakarta',
    credential: 'Certified Junior Accountant',
    meta: '2020 – 2023 · Grade 90 / 100',
  },
]);

export const certifications = Object.freeze([
  {
    name: 'Data Classification & Summarization Using IBM Granite',
    skills: ['LLM', 'AI', 'Data Classification', 'Summarization'],
    meta: 'Issued 2025',
    image: 'images/data-classification-and-summarization-using-ibm-gra.png',
    url: 'https://www.credly.com/badges/63b9735e-287c-4b9f-a7f0-5b9a0bf29d23',
  },
  {
    name: 'OCI AI Foundation',
    skills: ['AI', 'Machine Learning', 'Cloud', 'OCI'],
    meta: 'Issued 2025',
    image: 'images/OCI25AICFA.png',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=60C896631E8D53E3698194EB8F5CC68CFB73A9D1E13B5AD67F6591A4076EB037',
  },
]);

export const skills = Object.freeze([
  {
    group: 'Data & Analytics',
    items: [
      'Excel (Advanced Formulas & VBA)',
      'PivotTables',
      'Power BI',
      'Power Query & DAX',
      'R Studio & RMarkdown',
      'Data Visualization',
    ],
  },
  {
    group: 'AI & Machine Learning',
    items: [
      'Python (Pandas, Scikit-learn)',
      'Natural Language Processing',
      'Sentiment Analysis',
      'Naive Bayes Classification',
      'K-Means Clustering',
      'Large Language Models (IBM Granite)',
      'Oracle Cloud AI Foundations',
    ],
  },
  {
    group: 'Automation & Engineering',
    items: [
      'n8n Workflow Automation',
      'ETL Pipeline & Data Mart Design',
      'Webhooks & API Integration',
      'Real-time Alerting',
      'PostgreSQL',
    ],
  },
  {
    group: 'Finance & Domain Expertise',
    items: [
      'Financial Reporting',
      'Bank Reconciliation & Payroll',
      'Government Finance Compliance',
      'Accounting Fundamentals',
    ],
  },
  {
    group: 'Design & Prototyping',
    items: ['Figma', 'Whimsical', 'Canva', 'UI/UX Research'],
  },
  {
    group: 'Leadership & Communication',
    items: [
      'Cross-functional Coordination',
      'Team Leadership (60+ members)',
      'Stakeholder Documentation',
      'Negotiation & Conflict Resolution',
    ],
  },
]);

export const experience = Object.freeze([
  {
    id: 'transjakarta',
    role: 'Data Annotator on AI Computer Vision',
    org: 'PT Transjakarta',
    period: 'Apr 2026 – Jun 2026',
    type: 'Professional',
    highlights: [
      'Reviewed, annotated, and versioned datasets for computer vision projects supporting public transportation operations.',
      'Conducted quality assurance testing for the “Tara” chatbot in the TJ app, ensuring response accuracy, clarity, and usability.',
      'Collaborated on improving dataset quality to support reliable model performance in real-world public service use cases.',
      'Gained hands-on experience in computer vision pipelines, including data preprocessing, labeling standards, and model readiness.',
    ],
    stack: ['Computer Vision', 'CVAT', 'Data Cleaning', 'AI Workflow'],
  },
  {
    id: 'jawapos',
    role: 'SEO Data Analyst Intern',
    org: 'PT Jawa Pos Group Multimedia',
    period: 'Feb 2026 – Apr 2026',
    type: 'Professional',
    highlights: [
      'Built an automated data collection and monitoring tool using Python, Apify, and PostgreSQL to structure competitor data for continuous performance tracking.',
      'Applied sentiment analysis and engagement analytics to detect content and audience trends, presenting findings through visual reports for stakeholders.',
      'Developed an automated data pipeline to extract, process, and distribute trending keyword insights supporting strategic planning.',
      'Built scheduled data monitoring and alert systems via Telegram bots for real-time reporting on key performance metrics.',
    ],
    stack: ['Python', 'Apify', 'PostgreSQL', 'Sentiment Analysis', 'Telegram Bots'],
  },
  {
    id: 'swan',
    role: 'Data Science & Automation Intern',
    org: 'PT SWAN Statistics',
    period: 'Sep 2025 – Apr 2026',
    type: 'Professional',
    highlights: [
      'Processed, cleaned, and validated financial and credit risk datasets.',
      'Built automated reporting and monitoring workflows using Excel (advanced formulas, VBA) and n8n.',
      'Developed real-time financial market alerts.',
      'Prepared structured analysis outputs and Excel-to-PPT materials for internal decision-making.',
    ],
    stack: ['Excel VBA', 'n8n', 'Workflow Automation', 'Financial Alerts'],
  },
  {
    id: 'kimiafarma',
    role: 'Big Data Analyst',
    org: 'Kimia Farma × Rakamin Academy',
    period: 'Jan 2024 – Feb 2024',
    type: 'Professional',
    highlights: [
      'Designed and implemented ETL pipelines for data warehouse development.',
      'Built structured data marts to support analytical queries.',
      'Developed Power BI dashboards translating complex datasets into actionable insights.',
    ],
    stack: ['Power BI', 'DAX', 'ETL', 'Data Warehousing'],
  },
  {
    id: 'himasifo',
    role: 'Ketua Himpunan',
    org: 'HIMASIFO UPN Veteran Jakarta',
    period: 'Jan 2025 – Jan 2026',
    type: 'Organizational',
    highlights: [
      'Led and supervised 60+ active members across 7 departments.',
      'Initiated and managed 10+ academic, career, and competition programs.',
      'Resolved internal conflicts through structured negotiation strategies.',
    ],
    stack: ['Leadership', 'Negotiation'],
  },
  {
    id: 'bem',
    role: 'Career Development Staff',
    org: 'BEM FISIP UPN Veteran Jakarta',
    period: 'Jan 2025 – Jan 2026',
    type: 'Organizational',
    highlights: [
      'Assisted in organizing career talks and employability programs.',
      'Managed budgeting, logistics, and post-event reporting.',
      'Managed partner activation and deliverables.',
    ],
    stack: ['Budgeting', 'Partner Management'],
  },
]);

export const projects = Object.freeze([
  {
    id: 'autoluxe',
    title: 'AutoLuxe',
    subtitle: 'Premium Car Workshop Mobile App',
    tagline: 'Premium car workshop mobile app for luxury vehicle owners',
    categories: ['design'],
    image: 'images/logo_autoluxe.png',
    cardTags: ['Figma', 'UI/UX', 'Mobile'],
    tags: ['Figma', 'UI/UX Design', 'Mobile App', 'Prototyping'],
    year: '2025',
    role: 'UI/UX Researcher',
    tools: 'Figma, Whimsical, Canva',
    description:
      'AutoLuxe is a premium mobile application designed to streamline the customer experience ' +
      'for luxury car workshop services. The app provides an intuitive interface for booking ' +
      'appointments, tracking service progress, and managing premium vehicle maintenance.',
    features: [
      'Easy appointment booking system with calendar integration',
      'Real-time service tracking and notifications',
      'Premium car catalog with detailed specifications',
      'Service history and maintenance reminders',
      'Direct communication with workshop staff',
      'Secure payment integration',
    ],
    links: [
      {
        text: 'View Figma',
        url: 'https://www.figma.com/design/VMAQqpvJRQqvzq4gDNKxPh/Autoluxe?node-id=0-1&p=f&t=wZM5p5NESZ19H70u-0',
      },
    ],
  },
  {
    id: 'mbsa',
    title: 'MBSA Dashboard',
    subtitle: 'Marketing Bank Survey Analysis',
    tagline: 'Marketing bank sentiment analysis of Gen Z financial behavior',
    categories: ['dashboard', 'analysis'],
    image: 'images/mbsa.png',
    cardTags: ['R Studio', 'RMarkdown', 'Analysis'],
    tags: ['R Studio', 'RMarkdown', 'Data Analysis', 'Sentiment Analysis'],
    year: '2025',
    role: 'Data Analyst',
    tools: 'R Studio, RMarkdown, ggplot2, tidyverse',
    description:
      'A comprehensive dashboard analyzing Gen Z financial behavior and survey responses for ' +
      'banking marketing strategies. Built using R Studio and RMarkdown, this project provides ' +
      'interactive visualizations and deep insight into youth banking preferences.',
    features: [
      'Survey response cleaning and validation',
      'Demographic breakdown and segmentation',
      'Interactive data visualizations',
      'Trend analysis across different banking products',
      'Behavioral pattern identification',
      'Actionable marketing insights',
    ],
    links: [{ text: 'GitHub Repo', url: 'https://github.com/farrelrchmd/mbsa_project' }],
  },
  {
    id: 'kimiafarma',
    title: 'Kimia Farma Sales',
    subtitle: 'Business Intelligence Dashboard',
    tagline: 'Comprehensive sales performance dashboard for a pharmacy chain',
    categories: ['dashboard'],
    image: 'images/rakamin.jpg',
    cardTags: ['Power BI', 'ETL', 'Data Analysis'],
    tags: ['Power BI', 'ETL', 'Data Pipeline', 'Sales Analytics', 'Business Intelligence'],
    year: '2024',
    role: 'BI Analyst',
    tools: 'Power BI, DAX, Power Query, Excel',
    description:
      'A comprehensive sales performance dashboard created for the Kimia Farma pharmacy chain ' +
      'as part of the Rakamin Academy program. The dashboard provides real-time insight into ' +
      'sales metrics, regional performance, and product trends.',
    features: [
      'Sales KPIs and performance metrics',
      'Regional sales comparison and analysis',
      'Product category performance tracking',
      'Time-series trend analysis',
      'Interactive filtering and drill-down',
      'Executive summary views',
    ],
    links: [
      {
        text: 'View Dashboard',
        url: 'https://www.linkedin.com/posts/farrelrioluckyrachmadi_starting-my-2nd-semester-im-delighted-to-activity-7158353107834310657-eHMF',
      },
    ],
  },
  {
    id: 'tokocrypto',
    title: 'Tokocrypto Sentiment',
    subtitle: 'Google Play Review Analysis',
    tagline: 'Google Play review sentiment analysis for a cryptocurrency app',
    categories: ['analysis'],
    image: 'images/sentimen.png',
    cardTags: ['Python', 'NLP', 'Colab'],
    tags: ['Python', 'NLP', 'Google Colab', 'Machine Learning', 'Naive Bayes'],
    year: '2024',
    role: 'Data Analyst',
    tools: 'Python, Pandas, Scikit-learn, Matplotlib, Google Colab',
    description:
      'A sentiment analysis project analyzing Google Play Store reviews for the Tokocrypto ' +
      'cryptocurrency application. Built using Python in Google Colab, this project implements ' +
      'natural language processing techniques to classify user sentiment and extract insight.',
    features: [
      'Text preprocessing and cleaning',
      'Sentiment classification (positive / negative / neutral)',
      'Review insight and trend analysis',
      'Word cloud visualization',
      'Rating correlation analysis',
      'User feedback categorization',
    ],
    links: [
      {
        text: 'View Colab',
        url: 'https://colab.research.google.com/drive/1WWVX9YgGHbNNFgfVAkyVb-3iAsw74RO8?usp=sharing',
      },
    ],
  },
  {
    id: 'n8n-stock',
    title: 'Stock Reminder Automation',
    subtitle: 'n8n Workflow Template',
    tagline: 'Automated stock alert system using n8n workflow automation',
    categories: ['automation'],
    image: 'images/n8n.png',
    cardTags: ['n8n', 'API', 'Automation'],
    tags: ['n8n', 'Workflow Automation', 'API Integration', 'Real-time Alerts'],
    year: '2025',
    role: 'Automation Prototype',
    tools: 'n8n, Webhooks, JSON Processing',
    description:
      'An automated stock reminder system built with n8n workflow automation. This template ' +
      'pulls real-time stock data from APIs, processes the information, and sends personalized ' +
      'alerts to users based on their preferences and stock price thresholds.',
    features: [
      'Real-time stock price monitoring via API',
      'Automated data pulling and processing',
      'Custom alert threshold configuration',
      'Multi-channel notifications (Email, Telegram, Slack)',
      'User preference management',
      'Scheduled data refresh and updates',
    ],
    links: [],
  },
]);

export const projectFilters = Object.freeze([
  { id: 'all', label: 'All' },
  { id: 'dashboard', label: 'Dashboards' },
  { id: 'analysis', label: 'AI & Analysis' },
  { id: 'automation', label: 'Automation' },
  { id: 'design', label: 'Design' },
]);

export const contacts = Object.freeze([
  {
    label: 'LinkedIn',
    value: 'Farrel Rachmadi',
    url: 'https://www.linkedin.com/in/farrelrioluckyrachmadi/',
    icon: 'linkedin',
  },
  {
    label: 'Email',
    value: 'rachmadifarrel@gmail.com',
    url: 'mailto:rachmadifarrel@gmail.com',
    icon: 'mail',
  },
  {
    label: 'GitHub',
    value: '/farrelrchmd',
    url: 'https://github.com/farrelrchmd',
    icon: 'github',
  },
  {
    label: 'Instagram',
    value: '@farrelrchmd',
    url: 'https://www.instagram.com/farrelrchmd/',
    icon: 'instagram',
  },
]);

/**
 * "Download CV" is deliberately not a file. Every click escalates one stage,
 * and the last one unlocks a plain-text card built from the data above.
 * Stages are clamped, so stage 3 is where a very persistent visitor lands.
 */
export const resumeVault = Object.freeze({
  to: profile.email,
  linkedin: contacts.find((channel) => channel.label === 'LinkedIn').url,

  stages: Object.freeze([
    Object.freeze({
      request: 'curl -O /assets/Farrel_Rachmadi_CV.pdf',
      responses: Object.freeze(['404 · no file here, just me']),
      title: 'You found the one button I didn’t automate.',
      note:
        'Everything else on this page builds itself from a single data file. This part still ' +
        'goes through me — because a PDF written six months ago describes a person who has ' +
        'since changed. Tell me what you’re working on and I’ll send today’s version, plus a ' +
        'short note on where I think I’d actually be useful to you.',
    }),
    Object.freeze({
      request: 'curl -O /assets/Farrel_Rachmadi_CV.pdf  --retry',
      responses: Object.freeze(['404 · still me', 'persistence: noted, respected']),
      title: 'Second try. I like where your head’s at.',
      note:
        'You retried a failed request instead of walking away — genuinely half the job in ' +
        'analytics. So let’s make this easy: the message below is already written. Add your ' +
        'name, press send, and you’re done in about eleven seconds. I read every one that ' +
        'isn’t a bot.',
    }),
    Object.freeze({
      request: 'curl -O /assets/Farrel_Rachmadi_CV.pdf  --force --please',
      responses: Object.freeze(['404 · okay, okay', 'unlocking the backup plan…']),
      title: 'Alright, you’ve out-stubborned me.',
      note:
        'Here’s a plain-text card with the parts people skim first — the summary, the numbers, ' +
        'the links. Yours to keep. The real CV still arrives by reply, though, and honestly ' +
        'that’s the better version: it comes with context, and with me on the other end of it.',
      unlock: 'Fine, take the short version',
    }),
  ]),

  /** Three doors into the same inbox — one click pre-writes the whole message. */
  intentLabel: 'First, what brings you here?',
  intents: Object.freeze([
    Object.freeze({
      id: 'role',
      label: 'Hiring for a role',
      subject: 'Your CV, please — we’re hiring',
      body: [
        'Hi Farrel,',
        '',
        'Your "Download CV" button refused to cooperate and sent me here instead.',
        'Well played. We’re hiring and I’d like to see the real thing.',
        '',
        '  Company  :',
        '  Role     :',
        '  Timeline :',
        '',
        'What caught my eye on your site:',
        '',
        'Talk soon,',
      ].join('\n'),
    }),
    Object.freeze({
      id: 'internship',
      label: 'Internship / magang',
      subject: 'Internship opening — would you like the details?',
      body: [
        'Hi Farrel,',
        '',
        'Found your portfolio, got 404’d by the CV button, and here I am.',
        'We have an internship spot that might suit you.',
        '',
        '  Company  :',
        '  Team     :',
        '  Period   :',
        '',
        'Send your CV over and let’s talk,',
      ].join('\n'),
    }),
    Object.freeze({
      id: 'curious',
      label: 'Collab, or just curious',
      subject: 'Hello from your portfolio',
      body: [
        'Hi Farrel,',
        '',
        'No job to offer — I just went looking for your CV and found a personality',
        'instead. Figured I’d say hello properly.',
        '',
        '  I’m       :',
        '  Working on:',
        '',
        'Would love to hear what you’re building lately,',
      ].join('\n'),
    }),
  ]),

  mailHint: 'Opens your mail app with everything but your name already written.',

  card: Object.freeze({
    filename: 'Farrel_Rachmadi_this_is_not_the_CV.txt',
    banner: [
      'This is not the CV.',
      'You asked three times, so here is the short version — the real one',
      'still comes with a reply, and I answer faster than most download links.',
    ],
    closing:
      'So: email me and the full one is yours, usually the same day. I read ' +
      'everything that isn’t a bot, and I’d genuinely like to hear what you’re building.',
  }),

  /** A small honest signal that a person, in a timezone, is on the other end. */
  clock: Object.freeze({
    city: 'Jakarta',
    timeZone: 'Asia/Jakarta',
    fallback: 'Somewhere in Jakarta, reading my inbox.',
    bands: Object.freeze([
      { from: 5, to: 9, line: 'awake, coffee in hand — you’ll hear back this morning.' },
      { from: 9, to: 18, line: 'I’m at my desk. Expect a reply today.' },
      { from: 18, to: 23, line: 'winding down, but I still check my inbox.' },
      { from: 23, to: 5, line: 'fast asleep — I’ll answer first thing.' },
    ]),
  }),

  footnote: 'No form, no funnel, no auto-responder. It lands in my actual inbox.',
  signature: '— Farrel',
});

export const navigation = Object.freeze([
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]);
