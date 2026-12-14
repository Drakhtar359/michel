export interface MetricItem {
  index: string;
  stat: string;
  value: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period?: string;
  region: string;
  category: string;
  scope: string;
  description: string[];
  specs: string[];
}

export interface CompetencyPillar {
  index: string;
  code: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  location?: string;
  issued: string;
}

export interface EducationItem {
  index: string;
  eyebrow: string;
  displayStat: string;
  degree: string;
  institution: string;
  meta?: string;
  detail: string;
}

export const PROFILE = {
  name: 'Michel Akl',
  monogram: 'MA',
  title: 'Electrical Engineer | Project Management Professional (PMP)®',
  location: 'Sofia, Bulgaria',
  secondaryLocation: 'Bsalim, Lebanon',
  availability: 'Open to European & International Opportunities',
  languages: [
    { name: 'English', level: 'Full Professional', proficiency: 100 },
    { name: 'French', level: 'Full Professional', proficiency: 100 },
    { name: 'Arabic', level: 'Full Professional', proficiency: 100 },
    { name: 'Bulgarian', level: 'Beginner', proficiency: 28 },
    { name: 'Italian', level: 'Beginner', proficiency: 28 },
  ],
  summary:
    'Electrical Engineer and PMP-certified project leader specializing in complex system integration, maritime retrofits, industrial automation, and end-to-end technical delivery. Proven track record managing multi-stakeholder engineering projects from feasibility and CAD design through on-site commissioning and regulatory compliance across Europe and the Middle East.',
  email: 'michel.georges.akl@gmail.com',
  phones: [
    { code: 'BG', display: '+359 87 728 2470', href: 'tel:+359877282470' },
    { code: 'LB', display: '+961 78 847 997', href: 'tel:+96178847997' },
  ],
  linkedinUrl: 'https://www.linkedin.com/in/michelgakl/',
  linkedinHandle: 'linkedin.com/in/michelgakl',
  portraitSrc: '/michel-portrait.jpg',
} as const;

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'competencies', label: 'Core Competencies', index: '03' },
  { id: 'certifications', label: 'Certifications', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
] as const;

export const METRICS: MetricItem[] = [
  {
    index: '01',
    stat: 'PMP®',
    value: 'PMP® Certified',
    label: 'Project Management Institute',
  },
  {
    index: '02',
    stat: 'B.Eng.',
    value: 'B.Eng. Electrical Engineering',
    label: 'Notre Dame University · Completed in English',
  },
  {
    index: '03',
    stat: 'Global',
    value: 'Multi-National Teams & Projects',
    label: 'Cross-border engineering leadership & field execution',
  },
  {
    index: '04',
    stat: '5',
    value: '5 Languages',
    label: 'EN, FR, AR (Full Professional) · BG, IT (Beginner)',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'field-operations',
    index: '01',
    role: 'Electrical & Automation Engineering Specialist',
    organization: 'Independent',
    period: 'Apr 2024 – Present',
    region: 'Bulgaria & Lebanon',
    category: 'Electrical Distribution & Building Automation',
    scope:
      'Independent electrical engineering and smart building operations serving residential, commercial, and industrial clients across Bulgaria and Lebanon, covering technical design through field commissioning.',
    description: [
      'Designed and executed power distribution boards and structured lighting systems.',
      'Engineered and deployed CCTV security architectures and low-voltage infrastructure.',
      'Delivered smart building automation integrating Zigbee and Matter ecosystems from specification to on-site handover.',
    ],
    specs: [
      'Power Distribution Boards',
      'Structured Lighting',
      'CCTV Security Architecture',
      'Zigbee & Matter',
      'Field Commissioning',
    ],
  },
  {
    id: 'mouawad-pm',
    index: '02',
    role: 'Project Manager',
    organization: 'Mouawad Consulting AS',
    period: 'Feb 2024 – Aug 2026',
    region: 'Maritime & Industrial Advisory',
    category: 'Project Leadership & Systems Integration',
    scope:
      'Maritime and industrial engineering consultancy specializing in vessel compliance and environmental retrofits; led end-to-end technical project delivery across design, vendor, and regulatory workflows.',
    description: [
      'Led shipboard Ballast Water Treatment System (BWTS) retrofit engineering projects from feasibility through onboard commissioning.',
      'Oversaw 3D piping and electrical design, vendor coordination, and multi-stakeholder system integration.',
      'Managed regulatory compliance documentation and classification society approval processes aligned with IMO standards.',
    ],
    specs: [
      'BWTS Retrofits',
      'AutoCAD Plant 3D',
      '3D Piping & Electrical Design',
      'Class Approvals',
      'Onboard Commissioning',
      'IMO Compliance',
    ],
  },
  {
    id: 'mouawad-epe',
    index: '03',
    role: 'Electrical Project Engineer',
    organization: 'Mouawad Consulting AS',
    period: 'Feb 2021 – Jan 2024',
    region: 'Maritime Engineering',
    category: 'Electrical Design & Shipboard Retrofits',
    scope:
      'Maritime engineering consultancy delivering shipboard environmental compliance upgrades; engineered electrical installations, performed onboard 3D vessel scans, and coordinated technical execution with vessel crews.',
    description: [
      'Designed electrical systems for the installation of new Ballast Water Treatment Systems (BWTS).',
      'Retrofitted new water management systems on existing ships.',
      'Scanned ships on-board and communicated directly with ship owners and chief engineers.',
    ],
    specs: [
      'Electrical System Design',
      'BWTS Retrofits',
      'On-Board 3D Scanning',
      'Ship Owner & Chief Engineer Liaison',
    ],
  },
  {
    id: 'trust-contracting',
    index: '04',
    role: 'Site Engineer',
    organization: 'Trust for Contracting & Trading',
    period: 'Oct 2020 – Jan 2021',
    region: 'Beirut, Lebanon',
    category: 'Field Supervision & Rehabilitation',
    scope:
      'Contracting and trading firm executing urban rehabilitation works; managed field supervision, standards enforcement, and INGO coordination across multi-unit residential renovations.',
    description: [
      'Supervised on-field workers to ensure compliance with engineering standards and regulations.',
      'Followed up and worked directly with an INGO in the Beirut renovation program covering more than 60 dwelling units.',
    ],
    specs: [
      'Field Supervision',
      'Standards & Regulatory Compliance',
      'INGO Coordination',
      'Beirut Renovation Program (60+ Units)',
    ],
  },
  {
    id: 'iotree',
    index: '05',
    role: 'Engineering Intern',
    organization: 'Internet of Trees (IOTree)',
    region: 'Embedded & IoT Systems',
    category: 'Hardware Prototyping',
    scope:
      'Connected hardware and IoT engineering team focused on embedded sensing and automation; contributed to hardware prototyping and API-driven automation workflows.',
    description: [
      'Built and refined embedded automation systems using Arduino and Raspberry Pi architectures.',
      'Developed and tested API-driven hardware-to-software control workflows and device prototypes.',
    ],
    specs: [
      'Arduino',
      'Raspberry Pi',
      'Embedded Automation',
      'API Integration',
      'Hardware Prototyping',
    ],
  },
];

export const COMPETENCIES: CompetencyPillar[] = [
  {
    index: '01',
    code: 'PM.DELIVERY',
    title: 'Project Management & Delivery',
    subtitle: 'Governance, execution control, and end-to-end lifecycle ownership.',
    items: [
      'PMP® Methodologies',
      'Multi-Stakeholder Coordination',
      'Technical Procurement',
      'Risk & Compliance Management',
      'Technical Documentation',
      'Field Commissioning',
    ],
  },
  {
    index: '02',
    code: 'EE.SYSTEMS',
    title: 'Electrical & Industrial Systems',
    subtitle: 'Power infrastructure, maritime retrofits, and intelligent automation.',
    items: [
      'Power Distribution Design',
      'Shipboard Systems & Retrofits (IMO Compliance)',
      'Smart Home & Building Automation (Zigbee, Matter, HVAC Integration)',
      'CCTV & Low-Voltage Systems',
    ],
  },
  {
    index: '03',
    code: 'ENG.TOOLS',
    title: 'Engineering & Analytical Tools',
    subtitle: '3D engineering CAD, embedded hardware, and operational analytics.',
    items: [
      'AutoCAD',
      'AutoCAD Plant 3D (3D Modeling & Isometric Drafting)',
      'Embedded Systems (Arduino, Raspberry Pi)',
      'Excel Power Query',
      'Technical Reporting',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: '01',
    title: 'Project Management Professional (PMP)®',
    issuer: 'Project Management Institute (PMI)',
    issued: 'Jul 2026',
  },
  {
    index: '02',
    title: 'ECS - Ballast Water Treatment Systems',
    issuer: 'TECHCROSS',
    location: 'Busan, South Korea',
    issued: 'Sep 2024',
  },
  {
    index: '03',
    title: 'McKinsey Forward Program',
    issuer: 'McKinsey & Company',
    issued: 'Apr 2024',
  },
  {
    index: '04',
    title: 'Security Awareness and Designated Security Duties',
    issuer: 'ALS Hellenic Maritime Training Center',
    location: 'Athens, Greece',
    issued: 'Feb 2024',
  },
  {
    index: '05',
    title: 'Safety Familiarization / Basic Training',
    issuer: 'ALS Hellenic Maritime Training Center',
    location: 'Athens, Greece',
    issued: 'Jan 2024',
  },
  {
    index: '06',
    title: 'Entrepreneurship in Emerging Economies',
    issuer: 'Harvard Business School',
    issued: 'Jan 2021',
  },
  {
    index: '07',
    title: 'Chargé De Consignation (CDC)',
    issuer: 'BUTEC Utility Services (BUS)',
    issued: 'Jul 2016',
  },
  {
    index: '08',
    title: 'Customer Care & Satisfaction',
    issuer: 'Ministry of Food S.A.L',
    issued: 'Oct 2015',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    index: '01',
    eyebrow: 'Engineering Degree',
    displayStat: 'B.Eng.',
    degree: 'Bachelor of Engineering in Electrical Engineering',
    institution: 'Notre Dame University, Zouk Mosbeh',
    detail:
      'Comprehensive engineering curriculum spanning power distribution systems, electrical machines, control architectures, electronics, and complex systems engineering.',
  },
  {
    index: '02',
    eyebrow: 'Secondary Education',
    displayStat: 'GS',
    degree: 'Baccalaureate, General Sciences',
    institution: 'Mont La Salle, Ain Saadeh',
    detail:
      'General Sciences track built on an intensive foundation in advanced mathematics, physics, and analytical sciences.',
  },
];
