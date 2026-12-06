export interface ExperienceEntry {
  company: string
  role: string
  duration: string
  location: string
  type?: string
  achievements: string[]
  stack: string[]
}

export interface EducationEntry {
  institution: string
  credential: string
  duration: string
  detail: string
}

export interface SkillsAssessment {
  assessingAuthority: string
  assessmentType: string
  anzscoCode: string
  occupation: string
  lodgementDate: string
  outcome: 'Approved'
  outcomeDate: string
}

export interface ProfessionalCertification {
  title: string
  issuer: string
  program: string
  year: string
}

export const profile = {
  name: 'Eric Alforque',
  firstName: 'Eric',
  lastName: 'Alforque',
  role: 'Full Stack Software Developer',
  tagline: 'Requirements-driven engineering for small to mid-sized enterprises.',
  intro:
    'Backend-focused software engineer with 10+ years building production systems across diverse domains. I specialize in API platforms, ETL and data synchronization pipelines, operational applications, and end-to-end integrations — shipping well-tested, observable systems that connect enterprise platforms with the teams that depend on them.',
  location: 'Bahrs Scrub, QLD, Australia',
  email: 'eric.alforque@gmail.com',
  phone: '0460 592 504',
  socials: {
    github: 'https://github.com/ealforque',
    linkedin: 'https://www.linkedin.com/',
    npm: 'https://www.npmjs.com/~ealforque'
  }
}

export const strengths: { title: string; body: string }[] = [
  {
    title: 'Requirements-driven engineering',
    body: 'I translate ambiguous business needs into precise software contracts — and the test suites that keep them honest under change.'
  },
  {
    title: 'Integrations & ETL',
    body: 'Years of building reliable bridges between heterogeneous systems with idempotency, exponential backoff, and end-to-end observability baked in by default.'
  },
  {
    title: 'Test-first craft',
    body: 'TDD, DDD, repository and service patterns, and 100% coverage targets on the codebases I own — because confidence is what makes code cheap to change.'
  },
  {
    title: 'System design & scalability',
    body: 'I design backend systems that scale cleanly under load — stateless services, fault-tolerant architectures, and clear failure modes from day one.'
  },
  {
    title: 'API design & contract-first development',
    body: 'Well-structured, versioned APIs with strong typing, clear boundaries, and contract-first thinking so frontend and backend stay in sync as the surface evolves.'
  },
  {
    title: 'Production reliability & observability',
    body: 'Logging, metrics, tracing, and alerting wired in so systems are diagnosable in production — not just functional in development.'
  }
]

export const techStack = {
  backend: ['PHP', 'Laravel', 'Node.js', 'Express', 'TypeScript', 'Python', 'Jest', 'PHPUnit'],
  frontend: ['Vue 3', 'React', 'TypeScript', 'Tailwind', 'jQuery', 'Bootstrap'],
  data: ['MySQL', 'PostgreSQL', 'SQL Server', 'Snowflake', 'Microsoft Fabric'],
  patterns: ['MVC', 'REST API', 'DDD', 'TDD', 'Repository Pattern', 'Service Layer', 'RBAC'],
  cloud: ['AWS', 'Azure', 'Linode', 'Terraform', 'Docker', 'GitHub Actions'],
  tooling: ['Sequelize', 'RabbitMQ', 'Stripe', 'JIRA', 'ClickUp', 'Azure DevOps', 'OpenAI']
}

export const experience: ExperienceEntry[] = [
  {
    company: 'GemLife',
    role: 'Full Stack Software Developer',
    duration: 'Jun 2025 — Present',
    location: 'Helensvale, QLD, Australia',
    type: 'Full Time',
    achievements: [
      'Built and extended a centralized integration platform and scheduled data pipelines connecting construction, procurement, CRM, workforce, HR, ERP, and document systems.',
      'Delivered IntelliHR ↔ HR3 onboarding and Onsite Companion ↔ Plexa purchase-order, project, and supplier synchronization workflows.',
      'Implemented ETL and scheduled ingestion for operational records, OSC document types and defect categories, BrightFox, SimPro, TechnologyOne, and Microsoft Fabric.',
      'Shipped event raffle, estimate and purchase-order, homeowner and RSR, analytics, secure image, SSO, and AI document-search applications.',
      'Added resilient vendor authentication, webhook delivery, proxy-aware rate limiting, retry handling, and explicit failure reporting across integration services.',
      'Maintained high Jest coverage while delivering through Azure and GitHub Actions CI/CD pipelines.'
    ],
    stack: [
      'Node.js',
      'TypeScript',
      'Express',
      'Vue 3',
      'React',
      'MySQL',
      'SQL Server',
      'RabbitMQ',
      'Azure',
      'GitHub Actions'
    ]
  },
  {
    company: 'StrongRoom AI',
    role: 'Software Developer',
    duration: 'Jan 2024 — Apr 2025',
    location: 'Melbourne, VIC, Australia',
    type: 'Full Time',
    achievements: [
      'Developed REST API endpoints for new features on the aged-care software platform.',
      'Implemented Tasmanian regulatory conformance updates across the platform.',
      'Authored unit tests for existing code blocks; reviewed peer pull requests regularly.',
      'Performed verification testing after each merge to ensure clean builds across environments.',
      'Partnered with customer success to triage and resolve production incident reports.'
    ],
    stack: ['Laravel', 'MySQL', 'REST API', 'Algolia', 'Vue 3', 'Rust', 'Git']
  },
  {
    company: 'My Green Butler / Wise Sustainability',
    role: 'Software Developer',
    duration: 'Apr 2023 — Sep 2023',
    location: 'Canberra, ACT, Australia',
    achievements: [
      'Developed REST API endpoints and migrated MySQL → PostgreSQL with zero data loss.',
      'Restructured codebase around DDD with repository + service layer patterns for testability.',
      'Implemented gamification mechanics and guest web-app content updates for the platform.',
      'Resolved latent bugs and shipped database structure changes alongside feature work.'
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'PostgreSQL', 'REST API', 'BitBucket', 'Git']
  },
  {
    company: 'Zhik Pty Ltd.',
    role: 'Full Stack Software Developer',
    duration: 'Aug 2022 — Dec 2023',
    location: 'St. Leonards, NSW, Australia',
    type: 'Contractor → Full Time',
    achievements: [
      'Maintained the production Magento instance — bug fixes and stakeholder feature requests.',
      'Integrated third-party modules into Magento and resolved JIRA service tickets.',
      'Built scheduled Python ETL pipelines from Magento databases for reporting.'
    ],
    stack: ['PHP', 'Magento', 'MySQL', 'API Mesh', 'Swagger', 'Python']
  },
  {
    company: 'Blueberry Markets',
    role: 'Backend Software Developer',
    duration: 'Apr 2022 — Aug 2022',
    location: 'North Sydney, NSW, Australia',
    type: 'Full Time',
    achievements: [
      'Developed REST APIs over MySQL using SSH identity files (.pem) on the Masonite framework.',
      'Built Python ETL into Snowflake for Google Ads, AdRoll (NextRoll), Meta Ads, Salesforce.',
      'Ingested MetaTrader data over MySQL connections secured by SSH identity files.',
      'Migrated frontend static pages into the existing Yii2 codebase with DTO + DI patterns.'
    ],
    stack: ['Python', 'Masonite', 'MySQL', 'Snowflake', 'Yii2', 'REST API']
  },
  {
    company: 'TERP',
    role: 'Backend Software Developer',
    duration: 'Dec 2020 — Apr 2022',
    location: 'Oslo, Norway',
    type: 'Full Time',
    achievements: [
      'Designed and built the API for a new MVP integrating multiple databases.',
      'Drove TDD + DDD with repository and service layer patterns across the codebase.',
      'Conducted code reviews; mentored a backend trainee from zero to handling JIRA tickets end-to-end.',
      'Onboarded new hires — local environment setup, code structure walkthroughs, and standups.'
    ],
    stack: ['PHP', 'Laravel', 'Lumen', 'MySQL', 'Docker', 'TDD', 'DDD']
  },
  {
    company: 'Osiris Systems PH / Meridian SoftTech Solutions',
    role: 'Full Stack Software Developer',
    duration: 'Jan 2014 — Dec 2020',
    location: 'Cebu, Philippines',
    type: 'Full Time',
    achievements: [
      'Interfaced directly with stakeholders to elicit, document, and validate software requirements.',
      'Translated requirements into shipped codebases — UAT, training, deployment, and sign-off.',
      'Drafted contracts and ran milestone presentations for software development engagements.'
    ],
    stack: ['PHP', 'Laravel', 'Lumen', 'MySQL', 'Blade', 'DDD', 'TDD']
  },
  {
    company: 'NCR Cebu Development Centre',
    role: 'Software Engineer',
    duration: 'Apr 2011 — Sep 2013',
    location: 'Cebu, Philippines',
    type: 'Full Time',
    achievements: [
      'Maintained device installation, configuration, and firmware update scripts for SelfServ Checkout.',
      'Developed device driver installation scripts; participated in code reviews with Atlanta engineers.',
      'Performed device integration, functional, and regression testing for terminal devices.'
    ],
    stack: ['C++', 'Perl', 'JIRA', 'VSS']
  }
]

export const personalProjects: {
  name: string
  purpose: string
  stack: string[]
  link?: string
  meta?: string
}[] = [
  {
    name: 'Sequelize Field Parser',
    purpose:
      'NPM package that lets you dynamically request only the columns you need from a Sequelize model.',
    stack: ['Node.js', 'TypeScript', 'Sequelize'],
    link: 'https://www.npmjs.com/package/@ealforque/sequelize-field-parser',
    meta: '100% Jest coverage · ESLint'
  },
  {
    name: 'Axios HTTP Logger',
    purpose: 'NPM package that logs Axios HTTP requests to a file for later review.',
    stack: ['Node.js', 'TypeScript', 'Axios'],
    link: 'https://www.npmjs.com/package/@ealforque/axios-http-logger',
    meta: '100% Jest coverage · ESLint'
  },
  {
    name: 'NexFile',
    purpose:
      'AI-powered, version-controlled document management system using deltas integrated with OpenAI.',
    stack: ['Node.js', 'Express', 'TypeScript', 'MySQL', 'Vue 3', 'Tailwind', 'OpenAI'],
    meta: 'MVC · DDD · TDD · SOLID · Repository pattern · 100% coverage'
  },
  {
    name: 'Knowy',
    purpose:
      'An AI-enabled document repository which turns documents into an accessible, searchable, and assisted knowledge ecosystem.',
    stack: [
      'Node.js',
      'TypeScript',
      'GitHub Actions',
      'MySQL',
      'File Handling',
      'Jest',
      'Azure',
      'OpenAI'
    ],
    meta: 'Semantic retrieval · Assisted knowledge workflows'
  },
  {
    name: 'Vessel Sentinel',
    purpose:
      'AI-enabled maritime operations compliance risk register that analyzes incident reports, identifies regulatory exposure, and routes ownership to designated personnel for assessment and mitigation.',
    stack: ['Node.js', 'TypeScript', 'Vue 3', 'MySQL', 'OpenAI', 'Tailwind'],
    meta: 'Compliance risk register · Incident analysis · Ownership routing'
  },
  {
    name: 'UAuth — Authentication Service',
    purpose:
      'Single shared authentication service for all served applications, with revocable JWT and CSRF protection.',
    stack: ['Express', 'TypeScript', 'MySQL', 'Vue 3', 'Terraform', 'AWS EC2/RDS'],
    meta: 'JWT HttpOnly + Double-Submit CSRF · 100% coverage'
  },
  {
    name: 'RESTful API Boilerplate',
    purpose: 'Feature-rich Laravel boilerplate for fast backend MVP development.',
    stack: ['Laravel', 'MySQL', 'Sanctum', 'Docker', 'GitHub Actions'],
    meta: 'Cursor & offset pagination · 100% PHPUnit coverage'
  }
]

export const education: EducationEntry[] = [
  {
    institution: 'Bachelor of Science in Information Technology',
    credential: 'Computer science foundations',
    duration: '2007 — 2011',
    detail:
      'Data structures, algorithms, databases, networking, and software engineering principles \u2014 the formal grounding underneath every system I have shipped since.'
  },
  {
    institution: 'Self-directed engineering practice',
    credential: 'Open-source NPM packages & TDD-driven side projects',
    duration: 'Ongoing',
    detail:
      'Maintain published NPM packages (Sequelize Field Parser, Axios HTTP Logger) with 100% Jest coverage. Build full-stack reference systems (NexFile, UAuth) to keep architectural patterns sharp.'
  }
]

export const skillsAssessments: SkillsAssessment[] = ([
  {
    assessingAuthority: 'Australian Computer Society',
    assessmentType: 'Skills Assessment for Migration - General Occupations',
    anzscoCode: '261312',
    occupation: 'Developer Programmer',
    lodgementDate: '30 Apr 2026',
    outcome: 'Approved',
    outcomeDate: '2 Jun 2026'
  },
  {
    assessingAuthority: 'Australian Computer Society',
    assessmentType: 'Skills Assessment for Migration - General Occupations',
    anzscoCode: '261313',
    occupation: 'Software Engineer',
    lodgementDate: '30 Apr 2026',
    outcome: 'Approved',
    outcomeDate: '2 Jun 2026'
  }
] satisfies SkillsAssessment[]).sort(
  (left, right) => Date.parse(right.outcomeDate) - Date.parse(left.outcomeDate)
)

export const professionalCertifications: ProfessionalCertification[] = [
  {
    title: 'IBM Certified Database Associate (DB2 Fundamentals)',
    issuer: 'IBM',
    program: 'IBM Professional Certification Program',
    year: '2010'
  }
].sort((left, right) => Number(right.year) - Number(left.year))
