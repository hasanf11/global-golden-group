// All site copy lives here so it can be updated without touching components.
// Content was gathered from the company profile, course documents and the previous
// gggroup.pro pages. All images and files the site uses live inside this project
// (public/media, public/files); nothing depends on the old website.

export const contact = {
  email: 'contact@gggroup.pro',
  phones: ['+961 3 643 382', '+961 70 771 574', '+968 9732 0041'],
  whatsapp: '9613643382',
  address: ['Hazmiyeh, Mar Mkhayel Boulevard Bldg, 6th Floor', 'Baabda, Lebanon'],
  instagramFounder: 'https://www.instagram.com/dr.joumanafakih/',
  linkedin: 'https://www.linkedin.com/in/dr-joumana-fakih-a8073592',
  facebook: 'https://www.facebook.com/jfakihnot',
  youtube: 'https://www.youtube.com/channel/UC1VqPOTQzz3rHabKgCcEwLA',
  aiPmpUrl: '/ai-pmp/',
  aiSalesUrl: '/ai-sales/',
  coachingUrl: '/coaching/',
};

// The AI in Sales bootcamp is paused (no date set). Its content is kept below; set this
// to true and add 'ai-sales' back to the page lists (vite.config.js, scripts/) to bring it back.
export const showAiSales = false;

// Site pages. `href` is the real URL (each page is its own HTML file).
// Structure from the "Website Structure & IT Brief" (Sept 2026): GGGroup develops
// companies, trains people and coaches leaders. Contact stays in the footer and
// behind the "Book a consultation" button.
export const pages = [
  { id: 'about', label: 'About', href: '/about/' },
  { id: 'company-development', label: 'Company Development', href: '/company-development/' },
  { id: 'training', label: 'Training & Certification', href: '/training/' },
  { id: 'coaching', label: 'Business Coaching', href: '/coaching/' },
  { id: 'impact', label: 'Impact', href: '/impact/' },
  { id: 'contact', label: 'Contact', href: '/contact/' },
];

// The three service paths (home page cards). Coaching is highlighted: a session
// with Dr. Joumana is the founder's main offer.
export const servicePaths = [
  { id: 'company', t: 'Company Development', d: 'Building stronger structures, systems, leadership and performance.', href: '/company-development/', img: '/media/photos/img-6113.webp', pos: '72% 30%', link: 'Explore company development' },
  { id: 'training', t: 'Training & Certification', d: 'Practical learning delivered live online, in person, and through recorded on-demand programs.', href: '/training/', img: '/media/photos/img-om05.webp', pos: '40% 50%', link: 'Explore training' },
  { id: 'coaching', t: 'Business Coaching', d: 'One-to-one guidance with Dr. Joumana for clearer decisions, stronger leadership and business growth.', href: '/coaching/', img: '/media/photos/img-3747.webp', link: 'Book a coaching session', featured: true },
];

// About page: our approach.
export const approach = [
  ['Clarity', 'Understand priorities and define the right direction.'],
  ['Structure', 'Turn goals into practical roles, systems and actions.'],
  ['Measurable progress', 'Follow implementation and review evidence of improvement.'],
];

// Training page: the four formats, each with its registration path.
export const trainingFormats = [
  { id: 'online', title: 'Live Online Training', text: 'Scheduled interactive sessions delivered online, in a set cohort with live discussion.', points: ['Scheduled cohorts', 'Interactive', 'Arabic & English'], link: 'Register for online training', href: '/contact/?service=training&format=online#form' },
  { id: 'inperson', title: 'In-Person Public Training', text: 'Scheduled programs in the classroom, open to individual registrations.', points: ['Set dates & venue', 'Individual registration', 'Certificate'], link: 'Register for in-person training', href: '/contact/?service=training&format=inperson#form' },
  { id: 'corporate', title: 'Corporate In-House Training', text: 'Customized training for your organization’s team, on-site or online, built around your goals.', points: ['Built on your needs', 'On-site or online', 'For teams'], link: 'Request corporate training', href: '/contact/?service=training&format=corporate#form' },
  { id: 'recorded', title: 'Recorded On-Demand Training', text: 'Pre-recorded programs to access anytime and complete at your own pace, within the stated access period.', points: ['Anytime', 'Your own pace', 'Completion certificate'], link: 'Explore recorded programs', href: '#ai' },
];

// Training page: what participants receive.
export const certInfo = [
  ['Certificate of completion', 'Recorded programs such as AI-PMP: awarded when you complete all sessions.'],
  ['Certificate of attendance', 'Live online and in-person courses: awarded on completing the program hours.'],
  ['Diploma award certificates', 'Strategic Business & Leadership Diploma: Bronze, Silver and Golden awards as you complete each level.'],
];

// Home page: featured success stories (ids from caseStudies).
export const featuredCases = ['harb', 'oman', 'redcross'];

// Current figures, as published on the AI-PMP registration page.
export const stats = [
  { value: 23, suffix: '', label: 'Years in management training & company development' },
  { value: 20000, suffix: '+', label: 'Leaders & professionals trained and developed' },
  { value: 150, prefix: '$', suffix: 'M+', label: 'Revenue growth delivered for clients' },
  { value: 30, suffix: '', label: 'Sectors and industries served' },
  { value: 95, suffix: '', label: 'Companies developed and restructured' },
];

export const founderHighlights = [
  { k: '$150M+', v: 'in revenue growth delivered for client companies' },
  { k: '400+', v: 'entrepreneurs supported in launching and growing ventures' },
  { k: '23 yrs', v: 'turning struggling companies back to profitability' },
];

// AI programs (pages /ai-pmp/ and /ai-sales/)
export const aiPmp = {
  title: 'AI-Powered Project Management Professional',
  short: 'AI-PMP',
  tagline: 'Project management no longer depends on your experience alone.',
  lede:
    'Learn to use AI to plan projects, analyze risks, track execution and prepare reports — so you make decisions with confidence and efficiency.',
  facts: [
    ['3', 'recorded intensive sessions'],
    ['6', 'training hours'],
    ['100%', 'self-paced'],
  ],
  price: '$100',
  includes: [
    'A practical framework for using AI across every project phase — from planning to closure',
    'A professional library of ready-made prompts for plans, project documents, reports and meeting minutes',
    'Ready templates: Project Charter, WBS, Risk Register, Communication Plan, Status Report, Lessons Learned',
    'A method for using AI in planning, risk management and decision-making',
    'Smart tools to track progress, prepare executive reports and analyze performance',
    'Certificate of completion from Global Golden Group',
  ],
  audience: [
    'Project, program & portfolio managers',
    'Operations and department managers',
    'Engineers and engineering project managers',
    'PMO members',
    'Entrepreneurs and business owners',
    'Consultants and business-development managers',
  ],
};

export const aiSales = {
  title: 'AI in Sales Strategy & Market Intelligence',
  short: 'Bootcamp',
  lede:
    'Read market data, get ahead of competitors and turn sales decisions into well-founded strategies — a 3-day intensive live on Zoom.',
  facts: [
    ['3', 'live evenings on Zoom'],
    ['2h', 'per session'],
    ['15', 'seats per cohort'],
  ],
  learn: [
    'Read sales data and uncover hidden growth opportunities',
    'Understand markets and competitors in depth with AI tools',
    'Build sales strategies on analysis, not guesswork',
    'Anticipate trends before they appear in the market',
  ],
};

export const credentials = [
  'Business & Leadership — Harvard University',
  'PhD, AI in Business Management',
  'Microsoft — AI & Copilot Specializations',
];

export const values = ['Passion', 'Professionalism', 'Empowerment', 'Integrity', 'Community', 'Hunger to Learn'];

export const presence = ['Lebanon', 'UAE', 'Oman', 'United Kingdom', 'Canada', 'USA'];

// Regional email desks were removed (inactive addresses). Left empty on purpose.
export const regionalDesks = [];

export const tiers = [
  {
    level: 'Bronze',
    award: 'Bronze Award Certificate',
    title: 'Certified Professional Manager',
    tone: 'bronze',
    modules: [
      ['SBLB1.1', 'Human Resource Management', 'HRM'],
      ['SBLB1.2', 'Project Management Professional', 'PMP'],
      ['SBLB1.3', 'Monitoring & Evaluation Certificate', 'MEC'],
    ],
  },
  {
    level: 'Silver',
    award: 'Silver Award Certificate',
    title: 'Mini-MBA',
    tone: 'silver',
    modules: [
      ['SBLS2.1', 'Organizational Leadership Certificate', 'OLC'],
      ['SBLS2.2', 'Organizational Strategic Planning', 'OSP'],
      ['SBLS2.3', 'Public Relations Management', 'PRM'],
    ],
  },
  {
    level: 'Golden',
    award: 'Golden Award Certificate',
    title: 'Certified Management Consultant',
    tone: 'gold',
    modules: [
      ['SBLG3.1', 'Total Quality Management', 'TQM'],
      ['SBLG3.2', 'Business Analysis Certificate', 'BAC'],
    ],
  },
];

// Detailed course pages (from the diploma content documents).
export const courses = [
  {
    id: 'pm',
    title: 'Applied Project Management',
    tag: 'Project Management',
    hours: 16,
    summary:
      'Apply the generally recognized practices of project management — from charter to closure — to deliver projects on scope, schedule and budget.',
    aim: 'Project management allows for effective change management and makes it less of a complex task. This course equips participants to apply the generally recognized practices of project management to successfully manage projects.',
    outcomes: [
      'Articulate the importance of project management in any business project',
      'Define clear project objectives with measurable outcomes',
      'Create a Work Breakdown Structure and a manageable schedule',
      'Control scope creep through structured change control',
      'Use tools and techniques to manage execution and lead high-performing teams',
    ],
    content: [
      'Global project & program management standards',
      'The five process groups and ten knowledge areas (PMBOK® Guide)',
      'Building a world-class project management plan',
      'Scope, cost and schedule baselines to evaluate progress',
      'Critical Path Method, risk analysis and risk response planning',
      'Procurement, quality assurance, stakeholder management and closure',
    ],
    method:
      'Interactive facilitation, practical exercises and group work. Each participant works on a real project from planning to final presentation. No tests, no exams — progress is measured by pre- and post-course self-assessment.',
  },
  {
    id: 'olc',
    title: 'Organizational Leadership Challenge',
    tag: 'Leadership',
    hours: 16,
    summary:
      'What effective leadership really requires — vision, ethics, charisma and the difference between managing, administering and leading.',
    aim: "Based on Dr. Quinn Mills' “Leadership: How to Lead, How to Live”, used at Harvard Business School, this course asks the crucial questions about leadership in today's organizations.",
    outcomes: [
      'Define leadership and explain why it matters',
      'Set and write a compelling vision',
      'Distinguish leadership from management and administration',
      'Apply the situational leadership model and leadership archetypes',
      'Navigate the risks of leading change',
    ],
    content: [
      'Leadership theories, including Fiedler’s contingency theory',
      'The role of ethics and charisma in leadership',
      'The seven bases for leadership',
      'Why formal authority alone does not guarantee leadership',
      'Central skills for effective leadership and how to develop them',
    ],
    method: 'Lectures, workshops, exercises, case studies, group work and group presentations.',
  },
  {
    id: 'osp',
    title: 'Organizational Strategic Planning',
    tag: 'Strategy',
    hours: 16,
    summary:
      'Lead the strategic planning process end-to-end using the Pfeiffer model — from values and vision to gap analysis and implementation.',
    aim: 'Strategic planning gets leaders to think strategically about long-term viability. Participants gain a detailed understanding of the planning process through the strategic change cycle.',
    outcomes: [
      'Use strategic planning to create quantum leaps in growth',
      'Apply the Pfeiffer model step by step',
      'Master strategic thinking, analysis, SBUs, LOBs and KPIs',
      'Translate strategy into operational and alternative plans',
    ],
    content: [
      'Strategic vs. executive / operational planning',
      'Pfeiffer, Scenario Planning, SWOT and PMSP models',
      'Values, vision and mission formation',
      'Performance evaluation and gap analysis',
      'Implementation planning and integration with operations',
    ],
    method:
      'Highly interactive: handbook, lectures, videos, case studies, group work and an “Ask the Expert” feature for direct questions.',
  },
  {
    id: 'hrm',
    title: 'Modern Human Resources Management',
    tag: 'Human Resources',
    hours: 16,
    summary:
      'A company cannot grow without its leaders growing first. Build an HR function that attracts, develops and retains great people.',
    aim: 'Provide a critical understanding of HRM theory, policy and practice, with emphasis on HR practices in organizations and the labor-market factors that shape policy choices.',
    outcomes: [
      'Understand the strategic significance of HRM',
      'Design recruitment, appraisal, rewards and equal-opportunity policies',
      'Assess the impact of HR policies on employees',
      'Earn an internationally accredited certificate',
    ],
    content: [
      'People management in a global context',
      'HRM and strategy, HR planning',
      'Recruitment, selection and interviewing',
      'Job analysis and job design',
      'Motivation, involvement and conflict at work',
      'Performance management and rewards',
    ],
    method: 'Interactive lectures, workshops, case studies, group work and presentations.',
  },
  {
    id: 'me',
    title: 'Monitoring & Evaluation',
    tag: 'Programs & NGOs',
    hours: 16,
    summary:
      'Identify the most valuable use of resources and judge — objectively — whether programs succeed.',
    aim: 'Strengthen the capacity of managers, planners, policy makers and donors to monitor and evaluate programs for improved effectiveness and efficiency.',
    outcomes: [
      'Master M&E terminology and the difference between monitoring and evaluation',
      'Use M&E data for planning, management and improvement',
      'Define Key Performance Indicators',
      'Build a program-specific M&E plan and results framework',
    ],
    content: [
      'Program management cycle and M&E cycles',
      'Logical framework for strategic planning',
      'Quantitative and qualitative data-collection tools',
      'Structuring technical reports and recommendations',
      'Preparing the final M&E plan',
    ],
    method: 'Workshop format with practical group work on a real project.',
  },
  {
    id: 'tqm',
    title: 'Total Quality Management',
    tag: 'Quality',
    hours: 16,
    summary:
      'Improve internal processes and customer satisfaction through continual improvement, benchmarking and performance excellence.',
    aim: 'Understand TQM and the process of improving the quality of goods and services through continual improvement of internal practices — and sustaining it to retain customer loyalty.',
    outcomes: [
      'Identify customer needs and the voice of the customer',
      'Measure the cost of poor quality and process effectiveness',
      'Apply benchmarking and process reengineering',
      'Select a performance-excellence framework and KPIs',
    ],
    content: [
      'Core values and paradigms of TQM',
      'Deming Prize, Kaizen, Gemba Kaizen and Six Sigma',
      'Quality Function Deployment (QFD)',
      'Organizational learning, renewal and change management',
      'Strategic quality management',
    ],
    method: 'Lectures, tutorials and mini case studies, with directed self-study.',
  },
  {
    id: 'bac',
    title: 'Business Analysis Certificate',
    tag: 'Business Analysis',
    hours: 16,
    summary:
      'Act as the bridge between business ideas and business capabilities — define needs and recommend solutions that deliver value.',
    aim: 'Develop analytical, critical-thinking and decision-making skills to create solutions to business problems — beginning with defining, analyzing and documenting requirements.',
    outcomes: [
      'Analyze and develop sustainable business models',
      'Run feasibility and business-model analysis on new ideas',
      'Document and manage requirements end-to-end',
      'Perform gap, problem, needs and cost-benefit analysis',
    ],
    content: [
      'Business Model Canvas: value propositions, segments, channels',
      'Revenue, pricing and cost structures',
      'Business plan components and pro-forma financials',
      'Test plans, quality control and data interpretation',
    ],
    method: 'Lectures, high interaction, group discussions and case studies with problem-based assignments.',
  },
  {
    id: 'pr',
    title: 'Public Relations Management',
    tag: 'Communication',
    hours: 16,
    summary:
      'Use PR to build credibility, earn media and social presence, and keep a consistent voice across every communication.',
    aim: 'Discover PR as the practice of managing the flow of information between an organization and the public — and use it as a key management function and reputation strategy.',
    outcomes: [
      'Plan and run a PR campaign',
      'Manage media relations and events',
      'Apply PR ethics and the PR planning process',
      'Understand PR inside organizations and consultancies',
    ],
    content: [
      'Meaning and development of public relations',
      'PR as a management function',
      'Event management and media relations',
      'Award-winning campaign examples',
    ],
    method: 'Lectures, tutorials and mini case studies, with directed self-study.',
  },
];

export const diplomas = [
  'Strategic Business Management',
  'NGO’s Management',
  'Educational Driving License',
  'Modern Human Resources',
  'Public Relations Management',
  'Leadership Challenge',
  'Marketing & Sales Management',
  'Life & Career Coaching',
  'Training of Trainers (TOT)',
];

export const tracks = [
  {
    code: 'BM1',
    name: 'Business & Management',
    items: ['Certified Professional Management', 'Professional Entrepreneurial Skills', 'Family Business Management', 'Advanced Human Resource Management', 'Customer Relationship Management', 'Personal Assistant & Executive Secretarial Skills', 'Managing & Leading Successful Change', 'Marketing & Sales Management', 'Construction Management', 'Retail Management'],
  },
  {
    code: 'OLC2',
    name: 'Organizational Leadership',
    items: ['Leading Global Businesses', 'Organizational Leadership Development', 'Strategic Leadership & Management', 'Executive Leadership', 'Leadership Development for Women', 'Digital Transformational Leadership Strategies', 'Managing & Leading Successful Change', 'Organizational Strategic Planning', 'Innovation Leadership', 'Finding Your VOICE as a Leader'],
  },
  {
    code: 'ENT3',
    name: 'Engineering & Technology',
    items: ['General IT Skills', 'Professional Communication, Spoken & Written', 'Writing Professional Proposals & Closing Deals', 'Electric Power Transmission & Distribution', 'MEP Engineering', 'AutoCAD & Revit', 'Computer Hardware & Network Engineering', 'Engineering Applications', 'Software Engineering', 'Reliability & Maintenance Engineering'],
  },
  {
    code: 'HSE4',
    name: 'Health, Safety & Environment',
    items: ['Oil & Gas Operational Safety', 'Health & Safety Management Professional', 'Health & Safety for Directors & Senior Managers', 'Humanitarian Response to Conflict & Disaster', 'Fire & Safety Engineering', 'Emergency Management & Disaster Preparedness', 'Logistics Management & Supply Chain', 'Behavioral Safety', 'Occupational Health & Safety Management', 'Master the Nutritional Science'],
  },
  {
    code: 'AFB5',
    name: 'Accounting, Finance & Banking',
    items: ['Financial Management', 'Finance & Accounting for Non-financial Managers', 'Computerized Accounting', 'Financial Planning', 'Retail Banking & Consumer Lending', 'General Banking', 'Business & Commercial Banking', 'Forensic Accounting', 'Investments & Wealth Management', 'ROI Investment'],
  },
  {
    code: 'AUD6',
    name: 'Internal, External & Lead Auditor',
    items: ['Certified External Auditor', 'ISO (QMS) Human Resource Management', 'ISO (QMS) Lead Auditor', 'ISO 14001 (EMS) Lead Auditor', 'OHSAS 18001 Lead Auditor', 'ISO 22000 (FSMS) Lead Auditor', 'ISO 27001 (ISMS) Lead Auditor', 'ISO 22301 (Business Continuity) Lead Auditor', 'ISO 50001 (Energy Management) Lead Auditor'],
  },
  {
    code: 'PTD7',
    name: 'Professional Teaching & Education',
    items: ['Training of Trainers (TOT)', 'Educational Driving License', 'Certified Professional Coordinator', 'Certified Professional Teacher', 'Modern Student Assessment Methodologies', 'Differentiated Learning', '21st Century Skills', 'Early Childhood Methods', 'Language & Literacy', 'Educational Psychology'],
  },
  {
    code: 'DMC8',
    name: 'Digital Media & Communication',
    items: ['Social Media Specialist', 'Social Media Etiquette', 'Digital Marketing Specialist', 'Journalism Certification', 'Journalism & Strategic Communication', 'International Etiquettes & Protocols', 'Business Etiquette', 'Radio & Television Presentation Skills', 'Strategic International Communication', 'Public Relations Management'],
  },
  {
    code: 'CLC9',
    name: 'Certified Life Coaching',
    items: ['Life Coaching Certificate', 'Coaching Skills for Managers', 'Career Coaching Certificate', 'Goal Setting to Success', 'Life Balance Planning', 'Happiness Life Coach Certification', 'Certified Relationship Workshop Facilitator', 'The Science of Well-Being', 'Mindshift: Break Through Obstacles to Learning'],
  },
  {
    code: 'SSS10',
    name: 'Top 10 Soft Skills for Success',
    items: ['Emotional Intelligence', 'Effective Time Management', 'Presentation & Public Speaking', 'Negotiation & Influencing', 'Effective Modern Communication', 'Stress Management', 'Business Writing', 'Problem-Solving Techniques', 'Creative Thinking Strategies', 'Focused Critical Thinking'],
  },
];

// Company Development: the four pillars (/company-development/).
export const services = [
  {
    title: 'Strategy & Direction',
    text: 'We clarify where the company is going and how it will get there: priorities, goals and a plan the whole team understands.',
    points: ['Strategy formulation & execution', 'Business plans & priorities', 'KPIs & targets'],
  },
  {
    title: 'Structure & Responsibilities',
    text: 'A clear organizational structure, roles and processes, so work no longer depends on one person and decisions move faster.',
    points: ['Organizational structure', 'Roles & job descriptions', 'Process redesign'],
  },
  {
    title: 'People & Leadership',
    text: 'The right people in the right roles, and leaders who can guide them, from hiring and onboarding to leadership development.',
    points: ['Hiring & recruiting', 'Performance & talent systems', 'Leadership development'],
  },
  {
    title: 'Systems & Performance',
    text: 'Management systems that keep quality and results consistent, including international standards and the tools to measure progress.',
    points: ['ISO 9001 · 22000 · 27001', 'Performance management', 'Reporting & follow-up'],
  },
];

export const methods = [
  { title: 'Instructor-Led', text: 'Classroom programs led by Dr. Joumana and senior faculty.', img: 'instructor' },
  { title: 'Online Live', text: 'Real-time virtual classrooms — interactive, from anywhere.', img: 'online-live' },
  { title: 'Online Anytime', text: 'Self-paced learning that fits an executive calendar.', img: 'online' },
  { title: 'On-Site', text: 'Delivered at your premises for your whole team.', img: 'onsite' },
  { title: 'Tailored', text: 'Programs designed around your organization’s goals.', img: 'tailored' },
];

export const testimonials = [
  {
    quote:
      'Even with 32 years of experience in design & construction management, and 14 years of projects in Lebanon and abroad, my team and I gained a lot from Dr. Joumana.',
    name: 'Chadi Massaad',
    role: 'Member of Parliament · Chairman, CMG',
  },
  {
    quote:
      'Our managers and future leaders loved Joumana’s practical, common-sense approach. We would recommend her to anyone looking to create healthy, thriving, positive, respectful workplaces.',
    name: 'Mustafa Abo Atia',
    role: 'General Manager, Al-Nidaa Alinsani Hospital',
  },
  {
    quote:
      'Joumana is one of the most pleasant people you will ever meet or work with. Her enthusiasm and creativity, coupled with a great sense of adaptability, make her a true leader and a passionate professional trainer.',
    name: 'Franck Royer',
    role: 'General Manager, Le Bristol Hotel',
  },
  {
    quote:
      'Thank you a million times for all the effort and the positive impact you created during the sessions. The interaction and participation among us were just great.',
    name: 'Joe Chakhtoura',
    role: 'Engineer · Project Management Professional',
  },
];

// Training photos. `place` is shown as a caption.
// New photos (Dec 2026), public/media/photos. `k` is the caption key (see photoCaptions).
export const photoCaptions = {
  oman: 'Training program · Oman', grad: 'Graduation · Oman', omanWs: 'Group workshop · Oman',
  ws: 'Hands-on workshop', cohort: 'Certified cohort', speak: 'Dr. Joumana Fakih speaking', team: 'Coaching a team',
};
export const photos = [
  ['img-0428', 'oman'], ['img-om05', 'omanWs'], ['img-6113', 'team'], ['img-1800', 'grad'], ['img-om07', 'omanWs'], ['img-0719', 'speak'],
  ['img-0727', 'omanWs'], ['img-6735', 'cohort'], ['img-om09', 'omanWs'], ['img-1380', 'oman'], ['img-6766', 'ws'], ['img-1812', 'grad'],
  ['img-om06c', 'oman'], ['img-1227', 'omanWs'], ['img-6166', 'ws'], ['img-0787', 'omanWs'], ['img-om08a', 'oman'], ['img-8974', 'cohort'],
  ['img-1699', 'oman'], ['img-om06a', 'oman'], ['img-6102', 'ws'], ['img-0720', 'speak'], ['img-1693', 'oman'], ['img-om08c', 'oman'],
  ['img-6771', 'ws'], ['img-1818', 'grad'], ['img-0760', 'omanWs'], ['img-0427', 'oman'],
].map(([src, k]) => ({ src, k }));

export const gallery = [
  { src: 'ceremony', place: 'Graduation ceremony · Lebanon' },
  { src: 'redcross-room', place: 'Lebanese Red Cross · Leadership program' },
  { src: 'workshop-3', place: 'Strategic Business & Leadership Diploma' },
  { src: 'workshop-2', place: 'Project Management for Engineers' },
  { src: 'session-4', place: 'Organizational Leadership Challenge' },
  { src: 'wide', place: 'Senior management program' },
];

export const gallery2 = [
  { src: 'oman-ministry', place: 'Muscat, Oman' },
  { src: 'presenting', place: 'Recruitment & selection masterclass' },
  { src: 'irc', place: 'International Rescue Committee · Lebanon' },
  { src: 'oman-cert', place: 'Certification · Oman' },
  { src: 'cert-handover', place: 'Strategic Business & Leadership Diploma' },
  { src: 'IMG_3877', place: 'Leading the room' },
  { src: 'diploma-banner', place: 'Professional Manager Skills' },
];

// Instagram reels. Drop MP4 files in public/media/reels/ and list them here:
// { video: 'reel-1.mp4', poster: 'reel-1.webp', title: '...', url: 'https://www.instagram.com/reel/...' }
// Until videos are added, the section shows photo cards that link to Instagram.
// Reels that play inside the website. Each entry is either a video file in public/media/reels
// ({ video: 'reel-1.mp4', poster: 'reel-1.jpg', title }) or an Instagram reel link
// ({ instagram: 'https://www.instagram.com/reel/XXXX/', poster: 'photos/img-0719', title }), which
// opens Instagram's own player inside the card when tapped. While empty, the placeholders below link to Instagram.
export const reels = [
  { video: 'reel-2.mp4', poster: 'reel-2-v2.webp', title: '5 platforms to work remotely with companies worldwide' },
  { video: 'reel-1.mp4', poster: 'reel-1.webp', title: 'Before you hire someone new' },
  { video: 'reel-3.mp4', poster: 'reel-3-v2.webp', title: 'Your team may already be using AI' },
  { video: 'reel-4.mp4', poster: 'reel-4-v2.webp', title: 'Why some companies make their crisis worse' },
];
export const reelPlaceholders = [
  { poster: 'photos/img-0719', title: 'AI for business leaders' },
  { poster: 'photos/img-0720', title: 'Keynotes & talks' },
  { poster: 'photos/img-6766', title: 'Hands-on workshops' },
  { poster: 'photos/img-0428', title: 'Leading the room' },
];
// Client logos (public/media/clients). Dark-background logos are excluded from the grayscale loop.
// Sectors for the Impact page logo wall (ids from clientLogos).
export const clientGroups = [
  { id: 'gov', ids: ['c25', 'c26', 'c28', 'c30', 'c31', 'c32', 'c34', 'c35', 'c36', 'c37', 'c38', 'c39', 'c40', 'c41', 'c42', 'c43', 'c44', 'c45', 'c46', 'c48'] },
  { id: 'ngo', ids: ['c04', 'c05', 'c06', 'c08', 'c10', 'c13', 'c18', 'c19', 'c21', 'c22', 'c23', 'c33'] },
  { id: 'edu', ids: ['c02', 'c03', 'c07', 'c09', 'c17', 'c29'] },
  { id: 'biz', ids: ['c00', 'c01', 'c11', 'c12', 'c14', 'c15', 'c20', 'c49', 'c50', 'c51', 'c52', 'c53', 'c54', 'c55', 'c56', 'c57', 'c58', 'c59'] },
];

export const clientLogos = ['c00', 'c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'c17', 'c18', 'c19', 'c20', 'c21', 'c22', 'c23', 'c25', 'c26', 'c28', 'c29', 'c30', 'c31', 'c32', 'c33', 'c34', 'c35', 'c36', 'c37', 'c38', 'c39', 'c40', 'c41', 'c42', 'c43', 'c44', 'c45', 'c46', 'c48',
  // Added Nov 2026: Harb Holding, Alfa Interfood, Zein J. Harb & Partners, Data Consult, Ezzedine Solar Energy,
  // Shoumar Trading (STC), United Group, Fadel Trading, Agri Masters, Intaglio, Happy Hooves Horse Club
  'c49', 'c50', 'c51', 'c52', 'c53', 'c54', 'c55', 'c56', 'c57', 'c58', 'c59'];

// Long-term participants (from "Testimonials & about Joumana Fakih", Nov 2026).
// `photo` refers to public/media/people/t-*.webp.
export const aiTestimonials = [
  {
    quote: 'Over the years, I attended several diplomas and training programs with Dr. Joumana. What makes her programs different is the teaching style — practical, strategic, and directly applicable to real business challenges. Beyond the knowledge, the continuous support and trust built through the years helped us implement new approaches to understanding our market and strengthening our business decisions.',
    name: 'Dr. Colette Khoury',
    role: 'Founder, Colette Khoury Academy',
    photo: 't-colette',
  },
  {
    quote: 'I participated in multiple programs and workshops led by Dr. Joumana. Each experience added new strategic insight into how we analyze data and make business decisions. Her approach combines strong analytical thinking with practical tools, and the support we received during and after the programs helped us apply these concepts effectively in our company.',
    name: 'Dr. Ziad El-Ibrik',
    role: 'Founder, Cane By Ziad',
    photo: 't-ziad',
  },
  {
    quote: 'I attended several training programs delivered by Dr. Joumana over the years. What stands out is her ability to translate complex business concepts into practical frameworks that teams can actually use. The training style encourages critical thinking, and the follow-up support helps participants implement what they learn in real organizational settings.',
    name: 'Mohammad Allameh',
    role: 'Head of the Admission Office, Hospital',
    photo: 't-alameh',
  },
  {
    quote: 'Through multiple programs and diplomas with Dr. Joumana, I gained a completely different perspective on business strategy and market analysis. Her teaching approach is both structured and practical, and the trust built throughout the learning journey made it easier to implement new strategies within my companies.',
    name: 'Dr. Wissam Salameh',
    role: 'Founder, The Dental SPA & Signee',
    photo: 't-salameh',
  },
  {
    quote: 'I have attended a number of Dr. Joumana’s programs and diplomas over the years. What makes them exceptional is the balance between strategic thinking and real-world business application. The insights, tools, and ongoing guidance helped us improve how we analyze performance and develop stronger commercial strategies.',
    name: 'Ali Fahs',
    role: 'Founder, United Group for Delivery & Shipping',
    photo: 't-alifhs',
  },
  {
    quote: 'After participating in several of Dr. Joumana’s programs, I developed a much stronger understanding of strategic decision-making and market analysis. Her structured teaching style and practical tools make complex topics accessible and directly applicable in real business environments.',
    name: 'Mirna Fadel',
    role: 'Business Development Manager, Fadel Holding',
    photo: 't-mirnafadel',
  },
  {
    quote: 'Dr. Joumana’s programs are unique in the way they combine academic rigor with practical business insight. Over time, through different training experiences, I gained valuable frameworks that support both professional development and strategic thinking.',
    name: 'Dr. Reem Deeb',
    role: 'Instructor, American University of Beirut (AUB)',
    photo: 't-reemdeeb',
  },
  {
    quote: 'Through several programs with Dr. Joumana, we were able to rethink how we approach strategy and sales within our company. Her teaching style focuses on real implementation, and the ongoing support helped us translate learning into tangible improvements in our business performance.',
    name: 'Amani Nazzal',
    role: 'Founder, Amanitrades — China Shipping',
    photo: 't-amani',
  },
];

// Recent training photos (public/media/events)
export const events = [
  { src: 'c34', place: 'Certified cohort' },
  { src: 'ne1', place: 'Leadership program · Oman' },
  { src: 'c21', place: 'AI tools workshop' },
  { src: 'c30', place: 'AI keynote' },
  { src: 'c11', place: 'Hands-on AI session' },
  { src: 'ne2', place: 'Graduation · Oman' },
  { src: 'c35', place: 'Executive workshop' },
  { src: 'ai-workshop', place: 'AI for managers' },
  { src: 'c32', place: 'One-to-one coaching' },
  { src: 'c40', place: 'Team exercise' },
  { src: 'c12', place: 'Strategy session' },
  { src: 'c38', place: 'Executive training' },
];

// Consultation form: service of interest. Order matches ?service=company|training|coaching|other.
export const interests = ['Company Development', 'Training & Certification', 'Business Coaching', 'Other'];

// Company Development: the development process.
export const processSteps = [
  ['Initial meeting', 'Understand the company, its priorities and expectations.'],
  ['Business assessment', 'Evaluate structure, processes, people and challenges.'],
  ['Tailored proposal', 'Define scope, phases, deliverables and timeline.'],
  ['Agreement', 'Confirm responsibilities, priorities and implementation terms.'],
  ['Implementation', 'Begin the approved development plan with your team.'],
  ['Progress monitoring', 'Follow implementation, performance and team adoption.'],
  ['Reporting', 'Regular progress updates, findings and recommendations.'],
  ['Completion & roadmap', 'Review results and set the next priorities.'],
];

export const teaserItems = [
  { k: 'AI program', t: 'AI-Powered Project Management', d: 'Use AI to plan, decide and report — with ready templates, prompts and a certificate.', href: '/training/#ai', img: '/media/photos/img-8583.webp' },
  { k: 'Signature diploma', t: 'Strategic Business & Leadership', d: 'Bronze, Silver and Golden award certificates — from manager to consultant.', href: '/training/#signature', img: '/media/photos/img-6735.webp' },
  { k: 'Certifications', t: '100+ accredited courses', d: 'Leadership, HR, project management, quality, finance, HSE and more.', href: '/training/#catalog', img: '/media/photos/img-1812.webp' },
];

// Interface text. Headings are [title, [indexes of gold words]].
export const ui = {
  story: {
    aria: 'Inside Global Golden Group — a scroll story',
    kicker: 'Global Golden Group',
    title: ['Step inside the work', 'of Dr. Joumana Fakih'],
    hint: 'Scroll to explore',
    skip: 'Skip intro',
    chapters: [
      { tag: '01 · The classroom', title: 'Leaders learn from someone who has done it.', text: 'Every program is led live by Dr. Joumana — small groups, real cases, built on 23 years of company work across the region.' },
      { tag: '02 · The curriculum', title: 'Everything a growing company needs, on one board.', text: 'Practical tools participants apply the next day at work:', chips: ['Strategy & growth', 'Organisation & structure', 'Processes & systems', 'AI & Copilot', 'KPIs & performance', 'Leadership & teams'] },
      { tag: '03 · Company development', title: 'Then we build it inside your company.', text: 'Restructuring, systems and growth plans delivered side by side with owners and management — 95 companies developed so far.' },
      { tag: '04 · AI in business', title: 'AI that connects your people and your business.', text: 'Certified AI & Copilot programs that turn new technology into faster decisions, better service and measurable productivity.' },
      { tag: '05 · The result', title: 'Thousands trained. Companies transformed.', text: 'Governments, international organisations and businesses across Lebanon and the Gulf trust Global Golden Group.' },
    ],
    cta: 'Book a session with Dr. Joumana',
    cta2: 'Explore our programs',
  },
  langSwitch: 'العربية',
  langShort: 'عربي',
  langSwitchLabel: 'عرض الموقع باللغة العربية',
  home: 'Home',
  announceBadge: 'New',
  announce: 'Business coaching with Dr. Joumana Fakih — book your first session',
  bookConsult: 'Book a consultation',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  menu: 'Menu',
  startAiPmp: 'Start AI-PMP',
  bookCoaching: 'Book a coaching session',
  chatWhatsApp: 'Chat on WhatsApp',
  whatsapp: 'WhatsApp',
  enquire: 'Enquire',
  explore: 'Explore',
  close: 'Close',
  emailCopied: 'Email copied ✓',
  fieldRequired: 'This field is required',
  fieldEmail: 'Please enter a valid email address',
  fieldInvalid: 'Please check this field',
  waGreeting: 'Hello Global Golden Group 👋 I visited your website and would like to ask about ',
  waGeneric: 'Hello Global Golden Group 👋 I visited your website and would like some information.',
  prevPhoto: 'Previous photo',
  nextPhoto: 'Next photo',
  openPhoto: 'Open photo:',

  hero: {
    eyebrow: 'Company development · Training · Business coaching',
    lines: ['Transforming businesses.', 'Developing people.', 'Building lasting growth.'],
    ledeA: 'Company development, professional training and business coaching designed to create measurable progress. Led by',
    name: 'Dr. Joumana Fakih',
    ledeB: '— executive business consultant with 23 years of experience.',
    primary: 'Book a session with Dr. Joumana',
    secondary: 'Explore our services',
    note: '',
    proof: [['Harvard', 'Business & Leadership'], ['PhD', 'AI in Business Management'], ['Microsoft', 'AI & Copilot Specializations']],
    chipRole: 'Founder & CEO',
    chipStat: '20,000+ professionals trained',
    portraitAlt: 'Dr. Joumana Fakih, Founder & CEO of Global Golden Group',
    trust: 'Trusted by governments, international organizations and industry leaders',
  },

  statsLabel: 'Global Golden Group in numbers',

  founder: {
    eyebrow: 'The Founder',
    title: ['Who is Dr. Joumana Fakih?', [3, 4]],
    badgeK: '$150M+',
    badgeV: 'revenue growth delivered for clients',
    short: 'Executive business consultant with 23 years of experience in management, HR, business development, leadership and organizational transformation. She works directly with owners and leaders through company development and one-to-one business coaching.',
    gggK: 'Global Golden Group',
    gggText: 'A business development and professional learning company supporting individuals, teams and organizations across Lebanon and the GCC.',
    discover: 'Discover GGGroup',
    lede: 'Business development and AI strategy expert. Over 23 years she has helped companies achieve more than $150 million in revenue growth, brought struggling businesses back to profitability, and supported 400+ entrepreneurs in launching and growing successful ventures.',
    full: 'She studied Business and Leadership at Harvard University, holds a PhD in AI in Business Management, and has Microsoft AI & Copilot specializations. Her programs have trained more than 20,000 leaders and professionals across 30 sectors — for corporates, governments and international organizations.',
    quote: '“As you progress, old ideas and perspectives die off. While as new powers are unleashed, you are initiated into higher levels of seeing the world.”',
    cite: '— Joumana Fakih, Founder & CEO',
    more: 'Meet Dr. Joumana',
    photoAlt: 'Dr. Joumana Fakih',
    speakingAlt: 'Dr. Joumana Fakih speaking about AI in business',
  },

  beliefs: {
    eyebrow: 'What we believe',
    title: ['Work to make a life, not just a living', [5, 6, 7]],
    vision: 'Vision',
    visionText: 'Create a world where people work to make a life, not just a living.',
    mission: 'Mission',
    missionText: 'Empower people around the world to fulfill dreams by powering on their full potential.',
    values: 'Values',
  },

  ai: {
    eyebrow: 'Recorded on-demand · Self-paced',
    title: ['Lead with AI, not behind it', [2, 3]],
    lede: 'Practical, Arabic-language programs that show managers exactly how to use AI in their daily work — with ready-made tools, templates and a certificate from Global Golden Group.',
    pmpTag: 'Self-paced · Certificate',
    salesTag: 'Live on Zoom · Limited seats',
    start: 'Start learning',
    ask: 'Ask',
    joinNext: 'Join the next cohort',
    details: 'Details',
    pmpGet: 'What you get with AI-PMP',
    audience: 'Who it’s for',
    salesLearn: 'In the sales bootcamp you learn to',
    waPmp: 'the AI-PMP program.',
    waSales: 'the next AI in Sales Strategy & Market Intelligence bootcamp.',
    certTitle: 'Your certificate of completion',
    certText: 'Finish AI-PMP and receive this certificate from Global Golden Group, signed by Dr. Joumana Fakih.',
    certAlt: 'Sample AI-PMP certificate of completion from Global Golden Group',
  },

  teaser: {
    eyebrow: 'Programs',
    title: ['Programs that move organizations forward', [4]],
    lede: 'Delivered in Arabic and English — in the classroom, live online, self-paced, or on-site for your team.',
    all: 'All programs',
  },

  signature: {
    eyebrow: 'Our signature program',
    title: ['Strategic Business & Leadership Diploma', [3, 4]],
    lede: 'An advanced program in core business, management and leadership skills — designed so that what you learn on Monday is implemented on the job by Tuesday. Three levels of certification.',
    hrs: 'hrs',
    trainingHours: 'training hours',
    enquirePrefix: 'Strategic Business & Leadership Diploma — ',
  },

  catalog: {
    eyebrow: 'Certificate programs',
    title: ['Courses led by Dr. Joumana', [3, 4]],
    lede: 'Internationally accredited certificates, taught in Arabic and English. Tap a course for its full outline.',
    hrsCert: 'hrs · Certificate',
    view: 'View program',
    diplomas: 'Professional diplomas',
    diploma: 'Diploma',
    tracks: 'Certification tracks',
    courses: 'courses',
    search: 'Search a course…',
    searchLabel: 'Search certification courses',
    none: 'No course matches your search. Ask us — we design tailored programs too.',
  },

  sheet: {
    meta: 'hrs · Arabic & English',
    outcomes: 'What you will be able to do',
    content: 'Course content',
    method: 'How you learn',
    enquire: 'Enquire about this program',
    wa: 'the program:',
  },

  services: {
    eyebrow: 'What we develop',
    title: ['Four pillars of a stronger business', [4, 5]],
    lede: 'Every engagement starts from the reality of your company and builds the parts that hold it back.',
  },
  process: {
    eyebrow: 'Our development process',
    title: ['A clear journey from first meeting to next stage', [7, 8]],
    note: 'Monitoring and reporting continue throughout implementation, not only at the end.',
  },
  paths: {
    eyebrow: 'What we do',
    title: ['Three ways we help you grow', [5]],
    lede: 'Develop your company, train your people, or work one-to-one with Dr. Joumana.',
  },
  about: {
    whoEyebrow: 'Who we are',
    whoTitle: ['Global Golden Group', [1, 2]],
    who: 'Global Golden Group is a business development and professional learning company supporting individuals, teams and organizations across Lebanon and the GCC. We work in three areas (company development, training & certification, and business coaching) with one approach: understand the real priorities, build the structure to act on them, and follow through until progress is measurable.',
    approachEyebrow: 'Our approach',
    approachTitle: ['Clarity, structure, measurable progress', [2, 3]],
  },
  formats: {
    eyebrow: 'Training formats',
    title: ['Four ways to learn with us', [0, 1]],
    lede: 'Recorded on-demand is its own format: learn anytime, at your own pace.',
  },
  cert: {
    eyebrow: 'Certification',
    title: ['What you receive', [2]],
    lede: 'Each program states what it awards and what is required to receive it.',
  },
  methods: { eyebrow: 'Learning methods', title: ['Learning that fits how leaders work', [4, 5]] },

  impact: { eyebrow: 'Impact', title: ['In the room with leaders across the region', [3]], more: 'See our impact' },
  gallery: { eyebrow: 'Training portfolio', title: ['Moments from our programs', [2]], where: 'Where we work' },
  clients: {
    eyebrow: 'Beneficiaries & partners',
    title: ['Organizations and professionals we have supported', [5]],
    lede: 'A selection of the institutions that have trusted Global Golden Group with their people.',
    all: 'All',
    groups: { gov: 'Government & ministries', ngo: 'NGOs & international', edu: 'Universities & education', biz: 'Companies' },
    count: 'institutions',
    more: 'Show all logos',
    less: 'Show fewer',
  },
  cases: {
    eyebrow: 'Institutional impact',
    title: ['Companies and institutions we have developed', [3, 4]],
    lede: 'National programs, governments, NGOs and growing companies — what we were asked to solve, what we did, and what changed.',
    public: 'Governments, programs & NGOs',
    company: 'Companies',
    context: 'Context',
    intervention: 'Strategic intervention',
    transformation: 'Structural transformation',
    impact: 'Impact',
    expected: 'Expected impact',
    open: 'Read the case',
    featuredTitle: ['Selected success stories', [1, 2]],
    featuredLede: 'A few of the companies and institutions we have helped develop.',
    more: 'Explore our impact',
  },
  testimonials: { eyebrow: 'What leaders say', prev: 'Previous testimonial', next: 'Next testimonial', from: 'Testimonial from' },
  voices: { eyebrow: 'Long-term participants', title: ['Results our participants report', [1]], stars: '5 out of 5' },
  reels: {
    eyebrow: 'Watch & learn',
    title: ['Leadership insights from Dr. Joumana', [3, 4]],
    lede: 'Short, practical lessons on leadership, AI and business growth — every week on Instagram.',
    more: 'More on Instagram',
    open: 'Open on Instagram',
    play: 'Play:',
    mute: 'Mute',
    unmute: 'Unmute',
  },
  membership: {
    eyebrow: 'International Professional Membership',
    title: 'Join a global community of professionals from 50+ countries',
    text: 'Our consultants, trainers and members are talent-development managers, instructional designers, performance consultants, coaches and leaders — in organizations of every size and sector.',
    perks: [
      'Practical resources and cutting-edge research',
      'Network with peers from around the world',
      'Member rates on programs, certifications and conferences',
      'Bronze, Silver and Golden membership levels',
    ],
  },
  cta: {
    title: 'Ready to move from challenges to clarity?',
    text: 'Tell us where your business or career needs to go next. We’ll suggest the right starting point within one business day.',
    programsTitle: 'Need training for your whole team?',
    programsText: 'We tailor any program to your organization’s goals and deliver it on-site, online or blended.',
    programsBtn: 'Request corporate training',
    consultingTitle: 'Ready for a business assessment?',
    consultingText: 'Tell us about your company. We’ll arrange an initial meeting to understand your priorities.',
    consultingBtn: 'Request a business assessment',
  },
  highlightsLabel: 'Results',

  contactPage: {
    direct: 'Talk to us directly',
    whatsapp: 'WhatsApp',
    email: 'Email',
    phone: 'Phone',
    phoneOman: 'Phone · Oman',
    hq: 'Headquarters',
    desks: 'Regional desks',
    name: 'Full name',
    title: 'Job title',
    company: 'Organization',
    phoneField: 'Phone / WhatsApp',
    emailField: 'Work email',
    interest: 'Service of interest',
    format: 'Preferred format',
    message: 'What would you like to achieve?',
    messagePh: 'Your goals, team size, timing…',
    send: 'Send request',
    sending: 'Sending…',
    error: 'Something went wrong. Please email us or message us on WhatsApp:',
    note: 'We respect your privacy and never share your details.',
    doneTitle: 'Thank you — your request is in.',
    doneText: 'We’ll review it and contact you within one business day to arrange a time. Nothing is booked yet; for anything urgent, reach us on WhatsApp.',
    another: 'Send another request',
  },
  footer: {
    about: 'Global Golden Group develops companies, trains people and coaches leaders across Lebanon and the GCC.',
    explore: 'Explore',
    reach: 'Reach us',
    aiPmp: 'AI-PMP Program',
    profile: 'Company profile (PDF)',
    rights: 'Global Golden Group. All rights reserved.',
  },
  dock: { enquire: 'Consultation', start: 'Book a session' },

  pageHeroes: {
    about: {
      crumb: 'About', eyebrow: 'About Global Golden Group',
      title: ['We develop companies, train people and coach leaders', [6, 7]],
      lede: 'Founded and led by Dr. Joumana Fakih, Global Golden Group helps individuals, teams and organizations across Lebanon and the GCC grow with clarity and structure.',
      jump: [['#who', 'Global Golden Group'], ['#founder', 'Dr. Joumana Fakih'], ['#approach', 'Our approach']],
    },
    'company-development': {
      crumb: 'Company Development', eyebrow: 'Company development',
      title: ['From individual effort to a stronger business system', [5, 6, 7]],
      lede: 'We help companies strengthen their structure, people, processes, leadership and performance.',
      imageAlt: 'Dr. Joumana Fakih facilitating a strategy session',
      cta: 'Request a business assessment',
    },
    training: {
      crumb: 'Training & Certification', eyebrow: 'Training & certification',
      title: ['Practical training that moves people into action', [5, 6]],
      lede: 'Professional programs for leaders, managers, teams, entrepreneurs and emerging trainers: live online, in person, in-house or recorded on demand.',
      jump: [['#formats', 'Training formats'], ['#ai', 'Recorded: AI-PMP'], ['#signature', 'Signature diploma'], ['#catalog', 'Program catalog'], ['#certification', 'Certificates']],
    },
    impact: {
      crumb: 'Impact', eyebrow: 'Our impact',
      title: ['20,000 professionals. 30 sectors. Real results.', [0, 1]],
      lede: 'From ministries in Oman and the UAE to the Lebanese Red Cross, international NGOs and fast-growing companies — this is what our work looks like.',
      jump: [['#cases', 'Companies developed'], ['#training-portfolio', 'Training portfolio'], ['#beneficiaries', 'Beneficiaries & partners'], ['#stories', 'Success stories']],
    },
    contact: {
      crumb: 'Book a consultation', eyebrow: 'Consultation',
      title: ['Tell us where you want to go next', [6, 7]],
      lede: 'Share a few details about your company, your team or your goals. We reply within one business day to arrange a time.',
    },
  },

  titles: {
    home: 'Global Golden Group — Company Development, Training & Business Coaching | Dr. Joumana Fakih',
    about: 'About Global Golden Group & Dr. Joumana Fakih',
    'company-development': 'Company Development | Global Golden Group',
    training: 'Training & Certification — AI-PMP, Leadership Diploma, Courses | Global Golden Group',
    impact: 'Our Impact | Global Golden Group',
    contact: 'Book a Consultation | Global Golden Group',
    'ai-pmp': 'AI-Powered Project Management Professional (AI-PMP) | Global Golden Group',
    'ai-sales': 'AI in Sales Strategy & Market Intelligence Bootcamp | Global Golden Group',
    coaching: 'Business Coaching with Dr. Joumana Fakih | Global Golden Group',
    notfound: 'Page not found | Global Golden Group',
  },
};

// Program landing pages (/ai-pmp/ and /ai-sales/). Arabic originals are on her
// registration pages; these are the English versions.
export const landings = {
  aiPmp: {
    id: 'ai-pmp',
    program: 'AI-PMP Program',
    kicker: 'By Global Golden Group',
    short: 'AI-PMP',
    title: 'AI-Powered Project Management Professional',
    tagline: 'Project management no longer depends on your experience alone.',
    lede: 'Learn how to use AI to plan projects, analyze risks, track execution and prepare reports — so you support your decisions with confidence and efficiency.',
    facts: [['3', 'Recorded intensive sessions'], ['6', 'Training hours'], ['100%', 'Flexible, self-paced']],
    badges: ['Learn on your own schedule', 'Practical applications', 'Certificate of completion'],
    heroImg: '/media/people/joumana-speaking.webp',
    format: 'Recorded · Self-paced',
    includesTitle: 'What the program includes',
    includes: [
      ['3 recorded training sessions', 'Each session is two hours — 6 training hours in total.'],
      ['Learn at your own pace', 'Watch, pause and replay the parts you need, during your access period.'],
      ['Certificate of completion', 'From Global Golden Group when you complete the program requirements.'],
    ],
    insight: 'Companies that use AI in project management don’t just deliver faster — they make better decisions and achieve higher results.',
    toolsTitle: 'The practical solutions and tools you get',
    tools: [
      'A practical framework for using AI across every phase of project management, from planning to closure',
      'A professional library of ready-made prompts to create project plans, project documents, reports and meeting minutes',
      'A method for using AI in planning, risk management and decision-making',
      'Smart tools to track project progress, prepare executive reports and analyze performance',
      'Training materials and templates you can use right after the program',
    ],
    certificate: {
      eyebrow: 'Certificate',
      title: 'Your certificate of completion',
      text: 'Complete the program and receive a certificate of completion from Global Golden Group — with your name, the program title and its core competencies.',
      points: [
        'Issued by Global Golden Group S.A.R.L, a legally registered training & consulting company',
        'Signed by Dr. Joumana Fakih, Founder & CEO',
        'Lists the six core areas: project lifecycle, Agile & hybrid approaches, AI planning & forecasting, risk & stakeholders, AI automation, team leadership',
      ],
      img: '/media/gallery/certificate-ai-pmp.webp',
      alt: 'Sample AI-PMP certificate of completion from Global Golden Group',
      caption: 'AI-PMP · Certificate of completion',
      badge: 'Sample',
      hint: 'Move your cursor over the certificate',
    },
    templatesTitle: 'Ready-made professional templates',
    templates: ['Project Charter', 'WBS', 'Risk Register', 'Communication Plan', 'Status Report', 'Lessons Learned'],
    audienceTitle: 'Who is this program for?',
    audience: [
      'Project Managers',
      'Program & Portfolio Managers',
      'Operations managers',
      'Department heads and team leaders',
      'Engineers and engineering project managers',
      'PMO members',
      'Entrepreneurs and business owners',
      'Consultants and business-development managers',
      'Anyone leading a project or initiative in their organization',
    ],
    price: '$100',
    priceNote: 'One-time payment · full program access',
    payment: 'Pay via Whish to +961 3 643 382, or contact us to choose another payment method.',
    closing: 'Invest in a skill that will change the way you manage projects — and give you a real competitive edge.',
    testimonials: [
      { quote: 'I joined to develop my project-management skills and the result exceeded my expectations. What I liked most were the practical tools and ready templates I could use immediately to plan projects, follow up on execution and prepare professional reports.', name: 'Dr. Colette Khoury', role: 'Founder, Colette Khoury Music Academy', photo: 't-colette' },
      { quote: 'This program changed how I see project management with AI. I learned to prepare project plans, analyze risks and produce reports in record time without compromising quality. The results showed quickly in how we manage projects.', name: 'Dr. Ziad El-Ibrik', role: 'Founder, Cane By Ziad', photo: 't-ziad' },
      { quote: 'One of the most practical project-management programs I have attended. The content wasn’t theoretical — it was full of tools and templates that sped up planning, organized our projects and helped us produce documents professionally.', name: 'Mohammad Allameh', role: 'Head of Admission Office, Hospital', photo: 't-alameh' },
      { quote: 'The program gave me a clear, practical framework for managing projects with AI. The ready templates and practical applications helped me improve planning, follow execution and make more effective decisions.', name: 'Dr. Wissam Salameh', role: 'Founder, The Dental SPA & Signee', photo: 't-salameh' },
      { quote: 'A rare program that combines strategic thinking with practical application. The tools and templates helped us improve project planning, organize our workflow and speed up delivery without compromising quality.', name: 'Ali Fahs', role: 'Founder, United Group for Delivery & Shipping', photo: 't-alifhs' },
    ],
    faq: [
      ['How is this program different from a traditional project-management course?', 'It doesn’t stop at explaining project-management concepts. It shows you how to use AI in every phase of a project — planning and documentation, risk management, tracking execution, reporting and making faster, more accurate decisions.'],
      ['Do I need technical experience or knowledge of AI?', 'No. The program is designed for all professionals, even if they have never used AI tools. We start from the basics, then move to practical applications you can use directly in your work.'],
      ['Is the program suitable for beginners in project management?', 'Yes. It suits beginners and those who want to develop their skills, and it adds real value for experienced project managers by introducing the latest AI applications in project management.'],
      ['How much time do I need?', 'The program is 3 recorded sessions of two hours each — 6 training hours in total — with practical exercises. You watch at your own pace, with no need for a full-time commitment.'],
      ['How is the program delivered? Are the sessions recorded?', 'Yes — the sessions are recorded and available online. You can watch, pause and replay any part during your access period, and you receive all the training materials.'],
      ['Will I get tools I can use after the program?', 'Yes. You get a professional prompt library, ready project-management templates and practical models, plus a selection of the best AI tools you can use directly in your projects.'],
      ['Is this program suitable for business owners and entrepreneurs?', 'Absolutely. If you run projects in your company or lead teams, it will help you improve planning, speed up execution, reduce risk and manage projects more efficiently with AI.'],
      ['What value will this program add for me?', 'You will learn to get project-management work done in less time, produce professional documents and reports, make data-driven decisions and use AI as a practical assistant at every stage of a project.'],
      ['Will I get a certificate?', 'Yes. All participants who complete the program receive a certificate of completion from Global Golden Group.'],
    ],
  },

  aiSales: {
    id: 'ai-sales',
    program: 'AI in Sales bootcamp',
    kicker: 'Intensive bootcamp · By Global Golden Group',
    short: 'AI × Sales',
    title: 'AI in Sales Strategy & Market Intelligence',
    tagline: 'Companies that use AI in sales don’t just sell more — they understand the market before everyone else.',
    lede: 'How to read market data, get ahead of competitors and turn your sales decisions into well-founded strategies.',
    facts: [['3', 'Live sessions on Zoom'], ['2h', 'Per session, 6:30–8:30 pm Beirut'], ['15', 'Seats per cohort']],
    badges: ['Live & interactive', 'Session recordings included', 'Certificate of completion'],
    heroImg: '/media/events/c30.webp',
    format: 'Live on Zoom',
    status: 'interest',
    includesTitle: 'In this program you will learn to',
    includes: [
      ['Read sales data', 'Uncover the hidden growth opportunities in your numbers.'],
      ['Understand the market', 'Analyze markets and competitors in depth with AI tools.'],
      ['Build strategy on analysis', 'Base your sales strategy on evidence, not guesswork — and anticipate trends before they appear.'],
    ],
    insight: 'Turn your commercial decisions from improvised to well-founded.',
    toolsTitle: 'The practical solutions and tools you get',
    tools: [
      'A practical framework for using AI to analyze sales data and read the market intelligently',
      'Professional, ready-made prompts for customer analysis and reporting with AI tools',
      'Ready models and reports to analyze performance and identify growth opportunities',
      'A clear method for turning data into more accurate, effective sales decisions',
      'Practical tools to anticipate market trends and understand customer behavior more deeply',
      'Training materials and templates you can use right after the program',
    ],
    templatesTitle: '',
    templates: [],
    audienceTitle: 'Who is this program for?',
    audience: [
      'Sales managers and commercial team leaders',
      'Business-development managers',
      'Entrepreneurs and business owners',
      'Marketing and market-analysis professionals',
      'Professionals aiming to advance their careers',
    ],
    price: '$200',
    priceNote: 'Per participant · 3 live sessions + recordings',
    payment: 'Seats are limited to 15 per cohort. Register your interest and we’ll confirm the next dates and payment options.',
    closing: 'Be among the few who lead the future of sales with AI.',
    testimonials: [
      { quote: 'After applying the tools from the program, we redesigned our entire sales strategy. Within six months our deal value rose by 40%, and the sales team now works with far more clarity and data-driven decisions.', name: 'Amani Nazzal', role: 'Founder, Amanitrades — China Shipping', photo: 't-amani' },
      { quote: 'What sets this program apart is that it links AI to real commercial decisions. After applying the tools we started spotting market opportunities faster and achieved clear revenue growth within the first quarter.', name: 'Mirna Fadel', role: 'Business Development Manager, Fadel Holding', photo: 't-mirnafadel' },
      { quote: 'This program changed how I use data in commercial decisions. I learned how AI can support sales strategy and reveal market opportunities faster. The results showed quickly in how our team works.', name: 'Dr. Ziad El-Ibrik', role: 'Founder, Cane By Ziad', photo: 't-ziad' },
      { quote: 'I joined to improve how we analyze the market and make more accurate sales decisions. Afterwards we started using new analysis methods that helped us understand our customers more deeply and build more effective sales strategies.', name: 'Dr. Colette Khoury', role: 'Founder, Colette Khoury Music Academy', photo: 't-colette' },
      { quote: 'A rare program that combines strategic thinking with practical application. The tools and models helped us improve how we analyze commercial performance and make more accurate sales decisions.', name: 'Dr. Reem Deeb', role: 'American University of Beirut (AUB)', photo: 't-reemdeeb' },
      { quote: 'The program gave me a clear framework for understanding the market and competitors differently. It helped me develop new strategies for dealing with customers and build stronger, more persuasive offers.', name: 'Dr. Wissam Salameh', role: 'Founder, The Dental SPA & Signee', photo: 't-salameh' },
    ],
    faq: [
      ['How is this program different from traditional sales training?', 'It doesn’t focus only on traditional selling techniques — it brings AI and data analysis into building sales strategy. You’ll learn to read the market, analyze customer data and make more accurate sales decisions instead of relying on intuition alone.'],
      ['Do I need technical experience or knowledge of AI?', 'No. The program is designed for sales managers, entrepreneurs and business professionals. Tools and applications are explained in a practical, simple way you can apply directly at work.'],
      ['Is the program suitable for beginners in sales?', 'Yes — for beginners and experienced professionals alike. Beginners get a clear framework for understanding markets and sales, while experienced professionals gain more advanced tools for data analysis and strategic decisions.'],
      ['How much time is required?', 'It’s an intensive program of 3 training sessions, two hours each, with practical applications and real business examples.'],
      ['Which platform is used? Will sessions be recorded?', 'The program is delivered live and interactively on Zoom, and session recordings are provided so participants can review the content at any time afterwards.'],
      ['Will I get tools I can use after the program?', 'Yes — training materials, analysis models, AI prompts and practical tools you can use directly to analyze your market and develop sales strategies.'],
      ['Is it suitable for business owners and entrepreneurs?', 'Absolutely. It helps business owners understand their market deeply, identify growth opportunities and build smarter sales strategies with AI.'],
      ['Will I get a certificate?', 'Yes. Participants receive a certificate of completion from Global Golden Group (GGG), a legally registered training and consulting company — a valuable addition to your CV and professional profile.'],
    ],
  },
};

export const landingUi = {
  register: 'Register now',
  registerInterest: 'Register your interest',
  ask: 'Ask on WhatsApp',
  instructor: 'Your instructor',
  instructorRole: 'Founder & CEO · Business development & AI strategy expert',
  instructorBio: 'With more than 23 years in company development and growth strategy, she has helped clients achieve over $150 million in revenue growth, rescued companies from distress and returned them to profitability, and supported 400+ entrepreneurs in launching and growing successful ventures.',
  toolkit: 'Toolkit',
  investment: 'Investment',
  formTitle: 'Register for the program',
  formInterestTitle: 'Join the next cohort',
  formLede: 'Fill in your details and our team will contact you within one business day to confirm your registration.',
  name: 'Full name',
  email: 'Email',
  phone: 'Phone / WhatsApp',
  country: 'Country / City',
  job: 'Job title',
  topics: 'Topics you’d like covered (optional)',
  submit: 'Submit registration',
  sending: 'Sending…',
  doneTitle: 'Registration received — thank you!',
  doneText: 'We’ll contact you shortly to confirm your place. To speed things up, you can complete payment now or message us on WhatsApp.',
  error: 'Something went wrong. Please register via WhatsApp or email:',
  faqTitle: 'Questions before you join',
  testimonialsTitle: 'What previous participants say',
  closingCta: 'Your transformation starts here',
  stars: '5 out of 5',
};

// Search-result descriptions (meta description / social previews), one per page.
export const seo = {
  home: 'Global Golden Group develops companies, trains people and coaches leaders across Lebanon and the GCC. Book a business coaching session with Dr. Joumana Fakih.',
  about: 'Founded by Dr. Joumana Fakih — Harvard-educated business development and AI strategy expert with 23 years of experience, $150M+ in client revenue growth and 20,000+ professionals trained.',
  'company-development': 'Company development for growing businesses: strategy, structure, people, leadership and performance systems. Request a business assessment with Global Golden Group.',
  training: 'Live online, in-person, corporate in-house and recorded on-demand training: AI-PMP, the Strategic Business & Leadership Diploma and 100+ courses in Arabic and English.',
  impact: 'Trusted by ministries, international organizations and companies across Lebanon, the Gulf and beyond. See our programs in action and what participants say.',
  contact: 'Book a consultation with Global Golden Group for company development, training or business coaching. WhatsApp +961 3 643 382 · contact@gggroup.pro',
  'ai-pmp': 'Learn to use AI to plan projects, analyze risks, track execution and prepare reports. 3 recorded sessions, 6 hours, self-paced, certificate. Taught by Dr. Joumana Fakih. $100.',
  'ai-sales': 'A live 3-session bootcamp on Zoom: read market data, get ahead of competitors and build sales strategies on analysis, not guesswork. With Dr. Joumana Fakih.',
  coaching: 'One-to-one business coaching with Dr. Joumana Fakih for business owners, executives and professionals. Book your first 45-minute strategy session.',
  notfound: 'Page not found.',
};

// One-to-one executive coaching landing page (/coaching/), from "Landing_Page_Arabic_v3".
// Shared on WhatsApp/Instagram: visitors fill a short qualifying form; it is emailed to
// the team and the visitor can send it to WhatsApp too. Set `calendly` to a booking link
// to show it on the thank-you screen (only after the form, as the brief asks).
export const coaching = {
  crumb: 'Business coaching',
  program: 'Business coaching — first session',
  calendly: '',
  kicker: 'Business coaching with Dr. Joumana Fakih',
  title: 'Clarity for the next stage of your business and career',
  lede: 'Individual coaching that turns your experience, challenges and ideas into a structured path forward.',
  whatTitle: 'What is business coaching?',
  what: 'Business coaching is a one-to-one working relationship. Together we look honestly at your business and your role in it, decide what matters most, and turn it into decisions and actions you carry out between sessions. It is not a course: everything is built around your company and your goals.',
  whatHow: 'How business coaching develops companies',
  whatPoints: [
    'Owners and managers make clearer, faster decisions.',
    'Roles, systems and the way you work with your team are put in order.',
    'Leaders delegate better, so the business stops depending on one person.',
    'Growth follows a plan with milestones you can measure.',
  ],
  pathsTitle: 'Coaching paths',
  paths: [
    ['Business Owner Coaching', 'For owners who need stronger systems, decisions, teams and growth direction.'],
    ['Executive & Leadership Coaching', 'For leaders developing influence, decision-making, delegation and performance.'],
    ['From Employee to Expert to Business Owner', 'For professionals turning their expertise into positioning, services and income.'],
  ],
  howTitle: 'How coaching works',
  how: [
    ['Clarity & diagnostic session', 'We look at where you are, what is in the way and what you want to achieve.'],
    ['Personalized roadmap', 'A clear plan with priorities, actions and milestones.'],
    ['Coaching & guided implementation', 'Regular sessions while you apply the plan, with support in between.'],
    ['Progress review & next steps', 'We review results together and set the next stage.'],
  ],
  outcomesTitle: 'Potential outcomes',
  outcomes: ['Clearer professional direction', 'Stronger positioning', 'Better leadership decisions', 'Structured services and offers', 'A practical implementation roadmap'],
  outcomesNote: 'Results depend on each client’s situation and commitment.',
  fPath: 'Coaching path',
  fPathUnsure: 'Not sure yet',
  heroImg: '/media/people/joumana-executive.webp',
  name: 'Dr. Joumana Fakih',
  nameRole: 'Founder, Global Golden Group',
  stats: [['23+', 'Years of experience'], ['20,000+', 'Leaders and professionals trained'], ['$150M+', 'Revenue growth for clients'], ['30+', 'Sectors and industries']],
  offerTitle: 'Book your first 45-minute strategy session',
  offerNote: 'No commitment · On Zoom · Leave with a first action plan',
  cta: 'Book your first session',
  limited: 'Sessions are limited each month.',
  aboutTitle: 'Who is Dr. Joumana Fakih?',
  about: [
    'With more than twenty-three years in company development and growth strategy, Dr. Joumana Fakih has helped clients achieve over $150 million in revenue growth, helped rescue struggling companies and return them to profitability, and supported more than 400 entrepreneurs in launching and growing successful ventures.',
    'She holds a PhD in AI in Business Management, has Microsoft AI & Copilot specializations, studied Business & Leadership at Harvard, and founded Global Golden Group, a legally registered consulting and training company that specializes in developing leaders and transforming companies toward sustainable growth.',
  ],
  challengesTitle: 'Are you facing one of these challenges?',
  challenges: [
    'A team that needs clearer direction and faster decisions.',
    'Administrative and financial processes that consume your time instead of serving you.',
    'You want to use AI but don’t know where to start.',
    'A feeling that your experience deserves a higher level of leadership.',
  ],
  getTitle: 'What will you get?',
  get: [
    ['A tailored leadership plan', 'Built on the reality of your company and your priorities — not ready-made templates.'],
    ['Practical AI tools', 'To speed up decisions, analyze performance and automate tasks.'],
    ['Ongoing support between sessions', 'By email and WhatsApp, so your decisions are supported when you make them.'],
    ['Clear success indicators', 'You measure the change in numbers, not impressions.'],
  ],
  testimonialsTitle: 'What our clients say',
  testimonials: [
    { quote: 'After applying what I learned, we redesigned our entire sales strategy. Within just six months our deal value rose by 40%, and the sales team now works with data-driven decisions.', name: 'Amani Nazzal', role: 'Founder, Amanitrades', photo: 't-amani' },
    { quote: 'One of the most practical programs I have attended. The tools and models we received helped us reorganize data analysis in our company and make smarter decisions.', name: 'Mohammad Allameh', role: 'Head of the Admission Office, Hospital', photo: 't-alameh' },
    { quote: 'The program gave me a clear framework for understanding the market and competitors differently. What I learned helped me develop new strategies and build stronger, more persuasive offers.', name: 'Dr. Wissam Salameh', role: 'Founder, The Dental SPA', photo: 't-salameh' },
  ],
  photosTitle: 'From our sessions',
  photos: [
    { src: '/media/events/c32.webp', alt: 'One-to-one coaching session' },
    { src: '/media/events/c12.webp', alt: 'Strategy session' },
    { src: '/media/events/c35.webp', alt: 'Executive workshop' },
    { src: '/media/events/c38.webp', alt: 'Executive training' },
    { src: '/media/events/ne1.webp', alt: 'Leadership program, Oman' },
    { src: '/media/events/c30.webp', alt: 'AI keynote' },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    ['How is this different from a group training course?', 'This is one-to-one coaching tailored to you, your goals and your field — not ready-made templates, but a plan built on a direct diagnosis of your company. Every session serves your priorities, not those of a group of twenty trainees.'],
    ['Is the program for entrepreneurs or only for executives?', 'It suits both. The focus differs: with entrepreneurs we work on building structure and strategy; with executives we work on developing leadership and improving organizational performance.'],
    ['Do I need technical experience or knowledge of AI?', 'No. The tools are explained in a practical, simple way. Whether you use AI every day or have never tried it, the program meets you where you are.'],
    ['What if I change my mind after the first paid session?', 'The first session of the package is a trial. If we are not a professional fit, you can withdraw and the full value of the remaining sessions is refunded — no commitment, no conditions.'],
    ['Will I get a certificate when I finish?', 'Yes — an accredited certificate of completion from Global Golden Group, a legally registered training and consulting company. Certificates are awarded on completing the twelfth session and the twenty-fourth session.'],
  ],
  formTitle: 'Book your first session',
  formLede: 'Answer a few quick questions so Dr. Joumana can prepare for your session. We’ll contact you within one business day to set the time.',
  fName: 'Full name',
  fEmail: 'Email',
  fPhone: 'Phone / WhatsApp',
  fRole: 'Your role',
  fCompany: 'Company / organization',
  fCountry: 'Country / City',
  fChallenge: 'Your main challenge right now',
  fChallengeOther: 'Something else',
  fChoose: 'Choose one',
  fGoal: 'What result would you like in the next 6 months? (optional)',
  submit: 'Request my first session',
  sending: 'Sending…',
  doneTitle: 'Thank you — your request is in!',
  doneText: 'WhatsApp has opened with your details: press send so Dr. Joumana’s team gets them. We have also emailed you a confirmation and will contact you within one business day. If WhatsApp did not open, use the button below.',
  doneWa: 'Send on WhatsApp',
  doneBook: 'Choose a time now',
  waIntro: 'Hello Dr. Joumana 👋 I just requested a first session on your website.',
  error: 'Something went wrong. Please send your request on WhatsApp or by email:',
};

// Institutional impact case studies (from "INSTITUTIONAL IMPACT.docx", Nov 2026), shown on /impact/.
// `logo` is a client logo in public/media/clients (or null). `group`: 'public' or 'company'.
export const caseStudies = [
  {
    id: 'qitabi', group: 'public', logo: 'c45',
    name: 'National Education Reform Program (Qitabi) — USAID-funded, Lebanon',
    meta: ['Senior Consultant, Trainer & Quality Monitor', '2015–2019'],
    context: 'A $90M national education reform program aimed at strengthening Lebanon’s public education system and modernizing institutional performance.',
    intervention: ['Executive training for administrators, trainers, facilitators and supervisors', 'Field performance monitoring and structured evaluation', 'Leadership development for school directors and coordinators', 'Institutional support to the Ministry of Education and CERD'],
    transformation: ['Strengthened leadership capacity at national and regional levels', 'Improved monitoring and quality assurance mechanisms', 'Enhanced institutional alignment with updated national curriculum frameworks'],
    impact: 'National-scale capacity building across public education institutions, with measurable improvements in governance, leadership performance and operational quality.',
  },
  {
    id: 'oman', group: 'public', logo: 'c36',
    name: 'Strategic Leadership Program — Supreme Planning Council, Sultanate of Oman',
    meta: ['Program Designer & Lead Trainer', '2018'],
    context: 'Executive-level leadership development initiative focused on strategic governance and performance management.',
    intervention: ['Strategy formulation frameworks', 'Vision–mission alignment systems', 'Crisis management and change leadership models', 'KPI-driven performance architecture'],
    transformation: ['Strengthened executive strategic thinking', 'Improved decision alignment across departments', 'Enhanced institutional execution discipline'],
    impact: 'Upgraded leadership capability within government planning structures through applied strategic management frameworks.',
  },
  {
    id: 'municipal', group: 'public', logo: null,
    name: 'Municipal Governance & EU-Funded Development Programs, Lebanon',
    meta: ['2016–2020'],
    context: 'EU-funded governance improvement programs, including ISO standard implementation across municipalities.',
    intervention: ['Governance restructuring', 'Quality management system implementation', 'Administrative process redesign', 'Institutional policy frameworks'],
    transformation: ['Strengthened municipal governance models', 'Standardized operational processes', 'Increased compliance and service quality'],
    impact: 'Improved transparency, accountability and operational efficiency across municipal administrations.',
  },
  {
    id: 'redcross', group: 'public', logo: 'c22',
    name: 'Lebanese Red Cross — Disaster Risk Reduction Program (EU MADAD Fund)',
    meta: ['Business Analyst, Strategic Consultant & Leadership Trainer', '2015–2025'],
    context: 'Multi-ministry disaster preparedness and community resilience program.',
    intervention: ['Strategic planning frameworks', 'Monitoring & evaluation systems', 'Leadership training', 'Cross-institutional coordination models'],
    transformation: [],
    impact: 'Enhanced institutional disaster preparedness capacity across schools, ministries and community networks.',
  },
  {
    id: 'humancall', group: 'public', logo: 'c05',
    name: 'Human Call Association & Affiliated Hospital',
    meta: [],
    context: 'Non-governmental association and healthcare institution requiring structured governance, HR systems and operational efficiency frameworks.',
    intervention: ['Institutional governance redesign', 'HR architecture and recruitment framework', 'Monitoring & evaluation systems', 'Policy and procedure formalization', 'Leadership and administrative training programs'],
    transformation: ['Strengthened institutional accountability', 'Standardized HR and performance systems', 'Improved administrative coordination', 'Enhanced service delivery efficiency'],
    impact: 'Higher operational clarity, improved workforce performance, reinforced institutional credibility and stronger organizational sustainability.',
  },
  {
    id: 'harb', group: 'company', logo: 'c49',
    name: 'Harb Holding S.A.L. — Industrial & Commercial Group',
    meta: ['6 years'],
    context: 'Large-scale commercial group requiring structural modernization and performance optimization.',
    intervention: ['Organizational structure redesign', 'Competitive environment analysis', 'Process re-engineering', 'Leadership development programs', 'Project management system implementation'],
    transformation: ['Streamlined operations', 'Improved executive alignment', 'Strengthened innovation culture'],
    impact: 'Sustainable performance growth, operational efficiency improvements and reinforced market positioning.',
  },
  {
    id: 'alfa', group: 'company', logo: 'c50',
    name: 'Alfa Interfood S.A.L.',
    meta: [],
    context: 'Major company requiring HR and operational system modernization.',
    intervention: ['Full HR department restructuring', 'Recruitment and performance systems', 'Employee development architecture', 'Process optimization'],
    transformation: [],
    impact: 'Improved HR performance, higher employee engagement, enhanced operational stability and long-term organizational growth.',
  },
  {
    id: 'dataconsult', group: 'company', logo: 'c52',
    name: 'Data Consult Group',
    meta: [],
    context: 'Need for a comprehensive HR architecture and compensation system redesign.',
    intervention: ['Market salary benchmarking (local & international)', 'Structured grading and compensation system', 'Performance evaluation system', 'HR policy framework', 'Executive HR leadership training'],
    transformation: [],
    impact: 'Reduced turnover, improved talent acquisition, increased transparency, and enhanced employee satisfaction and productivity.',
  },
  {
    id: 'ezzedine', group: 'company', logo: 'c53',
    name: 'Ezzedine for Solar Energy',
    meta: [],
    context: 'Operational and strategic expansion transformation.',
    intervention: ['Departmental creation and structural integration', 'HR systems implementation', 'Marketing identity enhancement', 'Policy and procedure architecture', 'Performance evaluation systems'],
    transformation: [],
    impact: 'Operational integration, improved communication flow, strengthened brand identity and sustained growth.',
  },
  {
    id: 'shoumar', group: 'company', logo: 'c54',
    name: 'Shoumar Trading Company — Paints & Tools',
    meta: [],
    context: 'Market expansion and supply chain optimization initiative.',
    intervention: ['Market analysis and competitive positioning', 'Supply chain and inventory optimization', 'Product line expansion', 'Sales team training', 'Digital marketing activation'],
    transformation: [],
    impact: 'Significant increase in sales volume, improved market share, stronger customer satisfaction and enhanced competitive positioning.',
  },
  {
    id: 'dashoil', group: 'company', logo: null,
    name: 'Dash Oil — Engine Oils',
    meta: [],
    context: '',
    intervention: ['Production quality enhancement', 'Product diversification', 'Distribution network expansion', 'Strategic partnerships', 'Sales and technical team training'],
    transformation: [],
    impact: 'Sales growth, stronger brand positioning, expanded regional presence and improved customer loyalty.',
  },
  {
    id: 'unitedgroup', group: 'company', logo: 'c55', ongoing: true,
    name: 'United Group & United Group Plus — Global Shipping & Delivery',
    meta: ['Ongoing'],
    context: 'Full operational restructuring and strategic expansion.',
    intervention: ['Operational process re-engineering', 'Digital tracking system integration', 'Internal policy & labor contract modernization', 'Performance evaluation systems', 'Market expansion strategy'],
    transformation: [],
    impact: 'Increased operational efficiency, cost reduction, improved customer satisfaction, market expansion and long-term sustainability.',
  },
  {
    id: 'noureddine', group: 'company', logo: null,
    name: 'Noureddine Metal S.A.R.L.',
    meta: [],
    context: '',
    intervention: ['Production process modernization', 'Supply chain optimization', 'Workforce capability development', 'Quality and contract value enhancement'],
    transformation: [],
    impact: 'Higher productivity, increased contract value, improved operational quality and expanded market share.',
  },
  {
    id: 'amanitrades', group: 'company', logo: null,
    name: 'Amanitrades — International General Trading (China Imports & Wholesale)',
    meta: ['Multi-year strategic development'],
    context: 'Wholesale trading company importing products from China, operating in a highly competitive, pricing- and supply-chain-sensitive market.',
    intervention: ['Market positioning and sourcing optimization', 'Supplier negotiation and procurement restructuring', 'Inventory and wholesale distribution strategy', 'Margin optimization and pricing architecture', 'Operational workflow redesign'],
    transformation: ['Improved supply chain coordination', 'Optimized stock management and turnover', 'Strengthened wholesale client acquisition strategy', 'Enhanced profitability through cost-control systems'],
    impact: 'Increased operational efficiency, stronger supplier leverage, improved gross margin stability and enhanced competitive positioning in the wholesale trading sector.',
  },
  {
    id: 'cane', group: 'company', logo: null,
    name: 'Cane by Ziad — Elderly Care Center',
    meta: [],
    context: 'Healthcare and elderly support center requiring operational structuring, service quality improvement and institutional growth planning.',
    intervention: ['Organizational structure development', 'HR policy design and staff performance systems', 'Service quality standards implementation', 'Internal governance framework', 'Leadership coaching and team alignment'],
    transformation: ['Clear operational hierarchy and accountability', 'Improved patient-care workflow systems', 'Strengthened staff coordination and service consistency', 'Enhanced compliance and quality management practices'],
    impact: 'Improved service quality, increased family trust and client satisfaction, stronger internal governance and sustainable operational stability.',
  },
];
