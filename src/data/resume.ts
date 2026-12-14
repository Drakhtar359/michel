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
  region: string;
  category: string;
  description: string[];
  execution: string;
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
  email: 'contact@michelakl.com',
  linkedinUrl: 'https://www.linkedin.com/in/michel-akl',
  linkedinHandle: 'linkedin.com/in/michel-akl',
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
    id: 'mouawad-consulting',
    index: '01',
    role: 'Senior Project Engineer',
    organization: 'Mouawad Consulting',
    region: 'Maritime & Industrial Advisory',
    category: 'Project Leadership & Systems Integration',
    description: [
      'Managed multi-stakeholder technical projects across engineering, vendor, and client teams.',
      'Directed complex system integration workflows from technical feasibility through delivery.',
      'Oversaw regulatory compliance workflows and classification society approval standards.',
    ],
    execution:
      'Led end-to-end shipboard Ballast Water Treatment System (BWTS) retrofit engineering projects, overseeing 3D piping/electrical design, vendor coordination, class approvals, and onboard commissioning.',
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
    id: 'field-operations',
    index: '02',
    role: 'Electrical & Automation Engineering Specialist',
    organization: 'Independent / Field Operations',
    region: 'Bulgaria & Lebanon',
    category: 'Electrical Distribution & Building Automation',
    description: [
      'Residential, commercial, and industrial electrical distribution design and execution.',
      'Smart building automation architectures and low-voltage system integration.',
      'End-to-end technical systems delivery and field commissioning.',
    ],
    execution:
      'Designed and executed distribution boards, structured lighting, CCTV security architectures, and Zigbee/Matter building automation systems.',
    specs: [
      'Power Distribution Boards',
      'Structured Lighting',
      'CCTV Security Architecture',
      'Zigbee & Matter',
      'Field Commissioning',
    ],
  },
  {
    id: 'iotree',
    index: '03',
    role: 'Engineering Intern',
    organization: 'Internet of Trees (IOTree)',
    region: 'Embedded & IoT Systems',
    category: 'Hardware Prototyping',
    description: [
      'IoT hardware prototyping and embedded system assembly.',
      'API-driven automation workflows and device integration.',
    ],
    execution:
      'Built and refined embedded automation systems using Arduino and Raspberry Pi architectures.',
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
      'Tableau',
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
    title: 'ECS — Ballast Water Treatment Systems',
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
