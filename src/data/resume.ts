export interface MetricItem {
  index: string;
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
  scope: string;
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

export interface CredentialItem {
  index: string;
  type: 'Certification' | 'Degree';
  title: string;
  issuer: string;
  meta: string;
  detail: string;
}

export const PROFILE = {
  name: 'Michel Akl',
  monogram: 'MA',
  title: 'Electrical Engineer | Project Management Professional (PMP)®',
  location: 'Sofia, Bulgaria (EU)',
  locationFull: 'Sofia, Bulgaria — Open to European & International Opportunities',
  languagesSummary: 'Fluent in English, French, and Arabic',
  languages: [
    { name: 'English', level: 'Full Professional' },
    { name: 'French', level: 'Full Professional' },
    { name: 'Arabic', level: 'Full Professional' },
  ],
  summary:
    'Electrical Engineer and PMP-certified project leader specializing in complex system integration, maritime retrofits, industrial automation, and end-to-end technical delivery. Proven track record managing multi-stakeholder engineering projects from feasibility and CAD design through on-site commissioning and regulatory compliance across Europe and the Middle East.',
  email: 'contact@michelakl.com',
  linkedinUrl: 'https://www.linkedin.com/in/michel-akl',
  linkedinHandle: 'linkedin.com/in/michel-akl',
  dossierSpecs: [
    { key: 'CREDENTIAL', value: 'PMP® (PMI, 2026)' },
    { key: 'DEGREE', value: 'B.E. Electrical Engineering' },
    { key: 'BASE', value: 'Sofia, Bulgaria (EU)' },
    { key: 'REGIONS', value: 'Europe & Middle East' },
    { key: 'LANGUAGES', value: 'EN · FR · AR' },
  ],
} as const;

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'competencies', label: 'Core Competencies', index: '03' },
  { id: 'credentials', label: 'Education & Credentials', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
] as const;

export const METRICS: MetricItem[] = [
  {
    index: '01',
    value: 'PMP® Certified',
    label: 'Project Management Institute',
  },
  {
    index: '02',
    value: 'B.E. Electrical Engineering',
    label: 'Completed in English',
  },
  {
    index: '03',
    value: '3 Languages',
    label: 'English, French, Arabic (Full Professional)',
  },
  {
    index: '04',
    value: 'Multi-Region Delivery',
    label: 'Europe & Middle East Field & Office Execution',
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
    scope:
      'Managed multi-stakeholder technical projects, complex system integration, and regulatory compliance workflows.',
    execution:
      'Led end-to-end shipboard Ballast Water Treatment System (BWTS) retrofit engineering projects, overseeing 3D piping/electrical design, vendor coordination, class approvals, and onboard commissioning.',
    specs: [
      'BWTS Retrofits',
      'AutoCAD Plant 3D',
      'Piping & Electrical Design',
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
    scope:
      'Residential, commercial, and industrial electrical distribution, smart building automation, and technical systems delivery.',
    execution:
      'Designed and executed distribution boards, structured lighting, CCTV security architectures, and Zigbee/Matter building automation systems.',
    specs: [
      'Power Distribution Boards',
      'Structured Lighting',
      'CCTV Security Architecture',
      'Zigbee & Matter Automation',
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
    scope: 'IoT hardware prototyping and API-driven automation.',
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
    subtitle: 'Governance, execution control, and lifecycle ownership',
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
    subtitle: 'Power, maritime retrofits, and intelligent building infrastructure',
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
    subtitle: 'CAD engineering, embedded platforms, and operational analytics',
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

export const CREDENTIALS: CredentialItem[] = [
  {
    index: '01',
    type: 'Certification',
    title: 'Project Management Professional (PMP)®',
    issuer: 'Project Management Institute (PMI)',
    meta: 'ISSUED 2026',
    detail:
      'Global standard certification validating predictive, agile, and hybrid project leadership across complex engineering lifecycles.',
  },
  {
    index: '02',
    type: 'Degree',
    title: 'Bachelor of Engineering in Electrical Engineering',
    issuer: 'Undergraduate Engineering Degree',
    meta: 'INSTRUCTION IN ENGLISH',
    detail:
      'Comprehensive foundation in power systems, electrical distribution, control architectures, electronics, and systems engineering.',
  },
];
