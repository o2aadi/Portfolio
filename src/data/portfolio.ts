import { withBase } from '../utils/paths';

export interface CaseStudyStructuredCard {
  title: string;
  body: string;
}

export interface CaseStudyRichBullet {
  label: string;
  text: string;
}

export interface CaseStudySection {
  id: string;
  eyebrow?: string;
  heading?: string;
  headingMuted?: string;
  subheading?: string;
  leadParagraph?: string;
  richBullets?: CaseStudyRichBullet[];
  mutedNote?: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: string;
  codeCompare?: { label: string; value: string }[];
  table?: { headers: string[]; rows: string[][] };
  images?: { src: string; alt?: string; caption?: string }[];
  groups?: {
    label: string;
    columns: 2 | 3;
    cards: CaseStudyStructuredCard[];
  }[];
  matrix?: {
    headers: string[];
    highlightCol?: number;
    rows: CaseStudyStructuredCard[][];
  };
  subsections?: {
    id: string;
    heading: string;
    image: { src: string; alt: string; caption?: string };
    numberedCallouts?: { number: string; title: string; body: string }[];
  }[];
  aiOpsTerminal?: {
    terminalTitle: string;
    terminalBadge: string;
    terminalLines: { num: string; line: string }[];
    terminalCaption: string;
  };
  cardGrid?: {
    columns: 2 | 3;
    cards: CaseStudyStructuredCard[];
  };
  highlightBanner?: CaseStudyStructuredCard;
}

export interface CaseStudy {
  slug: string;
  routePath: string;
  kicker?: string;
  title: string;
  subtitleLead?: string;
  subtitle: string;
  tags: string[];
  heroImage: string;
  heroCaption?: string;
  thumbnailImage?: string;
  embedUrl?: string;
  externalLinkLabel: string;
  externalLinkUrl: string;
  services: string;
  stack: string;
  timeline: string;
  snapshot?: {
    heading: string;
    items: { label: string; value: string; wide?: boolean }[];
    win?: { label: string; text?: string; bullets?: CaseStudyRichBullet[] };
  };
  sections: CaseStudySection[];
}

export interface BookItem {
  id: string;
  spine: string;
  cover: string;
  title: string;
}

export interface SkillBadge {
  id: string;
  label: string;
  bgColor: string;
  iconColor: string;
  rotate: number;
  iconPath: string;
  desktopPos: React.CSSProperties;
  tabletPos: React.CSSProperties;
  mobilePos: React.CSSProperties;
}

export const SITE_META = {
  brandName: 'Aditya Bharadwaj',
  roleTitle: 'UI/UX and Product Designer',
  availability: 'Available to work',
  linkedinUrl: 'https://www.linkedin.com/in/o2aadi/',
  whatsappUrl: 'https://wa.me/919555507893',
};

export const HERO_SLIDES = [
  withBase('/assets/dy33cRx7Htd0LMFs20v0O7lMmY8.png'),
  withBase('/assets/zMFBzvt7NmePte2CkzPVXh9RUA.jpg'),
  withBase('/assets/mP7m4gPskPthrG4v57n8TTRibY.jpg'),
];

export const INTRO_STATEMENT =
  'I specialize in uncovering the "why" behind user drop-offs to build interfaces that feel intuitive, not intrusive.';

export const SKILL_BADGES: SkillBadge[] = [
  {
    id: 'strategy',
    label: 'Strategy',
    bgColor: 'rgb(255, 213, 0)',
    iconColor: 'rgb(102, 0, 128)',
    rotate: 4,
    iconPath:
      'M108,188a32,32,0,1,1-32-32A32,32,0,0,1,108,188ZM53.66,117.66,68,103.31l14.34,14.35a8,8,0,0,0,11.32-11.32L79.31,92,93.66,77.66A8,8,0,0,0,82.34,66.34L68,80.69,53.66,66.34A8,8,0,0,0,42.34,77.66L56.69,92,42.34,106.34a8,8,0,0,0,11.32,11.32ZM215.31,188l14.35-14.34a8,8,0,0,0-11.32-11.32L204,176.69l-14.34-14.35a8,8,0,0,0-11.32,11.32L192.69,188l-14.35,14.34a8,8,0,0,0,11.32,11.32L204,199.31l14.34,14.35a8,8,0,0,0,11.32-11.32ZM165.66,50.34,163.31,48H184a8,8,0,0,0,0-16H144a8,8,0,0,0-8,8V80a8,8,0,0,0,16,0V59.31l2.34,2.35c17.93,17.93,17.9,35.4,14.71,46.9-4.64,16.77-19.36,31.77-35,35.68A8,8,0,0,0,136,160a8.13,8.13,0,0,0,1.95-.24c21.21-5.3,40.35-24.6,46.53-46.93C190.58,90.78,183.9,68.59,165.66,50.34Z',
    desktopPos: { bottom: 52, right: -78 },
    tabletPos: { bottom: 18, right: 20 },
    mobilePos: { bottom: 48, left: '72%', transform: 'translateX(-50%) rotate(4deg)' },
  },
  {
    id: 'uiux',
    label: 'UI/UX',
    bgColor: 'rgb(71, 71, 71)',
    iconColor: 'rgb(186, 255, 208)',
    rotate: 4,
    iconPath:
      'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H88V56H216V200Z',
    desktopPos: { top: '50%', left: -57, transform: 'translateY(-50%) rotate(4deg)' },
    tabletPos: { top: '50%', left: -12, transform: 'translateY(-50%) rotate(4deg)' },
    mobilePos: { bottom: 122, left: '25%', transform: 'translateX(-50%) rotate(4deg)' },
  },
  {
    id: 'prototyping',
    label: 'Prototyping',
    bgColor: 'rgb(255, 69, 171)',
    iconColor: 'rgb(201, 255, 251)',
    rotate: -4,
    iconPath:
      'M80,224a8,8,0,0,1-8,8H56a16,16,0,0,1-16-16V184a8,8,0,0,1,16,0v32H72A8,8,0,0,1,80,224ZM213.66,82.34l-56-56A8,8,0,0,0,152,24H120a8,8,0,0,0,0,16h24V88a8,8,0,0,0,8,8h48v40a8,8,0,0,0,16,0V88A8,8,0,0,0,213.66,82.34ZM80,24H56A16,16,0,0,0,40,40V64a8,8,0,0,0,16,0V40H80a8,8,0,0,0,0-16ZM208,168a8,8,0,0,0-8,8v40h-8a8,8,0,0,0,0,16h8a16,16,0,0,0,16-16V176A8,8,0,0,0,208,168ZM48,152a8,8,0,0,0,8-8V104a8,8,0,0,0-16,0v40A8,8,0,0,0,48,152Zm104,64H112a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Z',
    desktopPos: { top: '50%', right: -98, transform: 'translateY(-50%) rotate(-4deg)' },
    tabletPos: { top: '50%', right: -16, transform: 'translateY(-50%) rotate(-4deg)' },
    mobilePos: { bottom: 124, left: '70%', transform: 'translateX(-50%) rotate(-4deg)' },
  },
  {
    id: 'wireframing',
    label: 'Wireframing',
    bgColor: 'rgb(82, 255, 105)',
    iconColor: 'rgb(50, 36, 255)',
    rotate: -5,
    iconPath:
      'M227.81,52.19a28,28,0,0,0-39.6,0h0a28.14,28.14,0,0,0-4,5L148,47.33A28,28,0,0,0,100.2,28.19h0A28,28,0,0,0,94.7,60L54.58,96.1a28,28,0,0,0-34.39,4.1h0a28,28,0,0,0,36.7,42.12l76.75,56.28a28,28,0,1,0,46.17-10.39,27.66,27.66,0,0,0-3.33-2.84L206.63,100q.69,0,1.38,0a28,28,0,0,0,19.8-47.79ZM161.39,180.05a28,28,0,0,0-18.29,5.64L66.36,129.41A28.15,28.15,0,0,0,65.29,108l40.12-36.11a28,28,0,0,0,38.37-9.12L180,72.66a27.88,27.88,0,0,0,8.17,19.13,28.61,28.61,0,0,0,3.32,2.85Z',
    desktopPos: { top: 51, right: -92 },
    tabletPos: { top: 18, right: 16 },
    mobilePos: { bottom: 200, left: '73%', transform: 'translateX(-50%) rotate(-5deg)' },
  },
  {
    id: 'research',
    label: 'Research',
    bgColor: 'rgb(5, 169, 255)',
    iconColor: 'rgb(248, 255, 191)',
    rotate: -4,
    iconPath:
      'M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z',
    desktopPos: { bottom: 52, left: -75 },
    tabletPos: { bottom: 18, left: 20 },
    mobilePos: { bottom: 48, left: '28%', transform: 'translateX(-50%) rotate(-4deg)' },
  },
  {
    id: 'ia-flows',
    label: 'IA & User Flows',
    bgColor: 'rgb(255, 94, 0)',
    iconColor: 'rgb(255, 243, 194)',
    rotate: 3,
    iconPath:
      'M216,56v60a4,4,0,0,1-4,4H136V44a4,4,0,0,1,4-4h60A16,16,0,0,1,216,56ZM116,40H56A16,16,0,0,0,40,56v60a4,4,0,0,0,4,4h76V44A4,4,0,0,0,116,40Zm96,96H136v76a4,4,0,0,0,4,4h60a16,16,0,0,0,16-16V140A4,4,0,0,0,212,136ZM40,140v60a16,16,0,0,0,16,16h60a4,4,0,0,0,4-4V136H44A4,4,0,0,0,40,140Z',
    desktopPos: { top: 62, left: -120 },
    tabletPos: { top: 18, left: 10 },
    mobilePos: { bottom: 200, left: '26%', transform: 'translateX(-50%) rotate(3deg)' },
  },
];

export const BOOKS: BookItem[] = [
  {
    id: '1',
    spine: withBase('/assets/f8UIZmI1wNu6YJJlUA3dgQTYEcQ.png'),
    cover: withBase('/assets/l9yIho7TNBXLAgzsYG3RhZs3Bk.png'),
    title: 'Binding / Deste',
  },
  {
    id: '2',
    spine: withBase('/assets/Wgxonflieg8SN760sffSvZKVY.png'),
    cover: withBase('/assets/ySOLnp9k4jXOSDTKgWFuTWUhFko.png'),
    title: 'Swiss Graphic Design',
  },
  {
    id: '3',
    spine: withBase('/assets/7nLjcpshmiaNQxNn3xqWdH45V5A.png'),
    cover: withBase('/assets/G4hdpBiSvVFf7HeaJZpBGIEy34.png'),
    title: 'Design Systems',
  },
  {
    id: '4',
    spine: withBase('/assets/UZqgzoorN8cfUauQGJHUnikQAio.png'),
    cover: withBase('/assets/W3nCsRDOZl7EB7lonhEEZi4wgvI.png'),
    title: '21st Century. Design After',
  },
  {
    id: '5',
    spine: withBase('/assets/3nqrTwkJ7zIESTmdQKWugklWvg.png'),
    cover: withBase('/assets/05NLq6qO4HjwvvPln5mlofzrEfw.png'),
    title: 'Making things that people like.',
  },
  {
    id: '6',
    spine: withBase('/assets/Vu5hWFSsX7E6AA36zAPgfcHrQmg.png'),
    cover: withBase('/assets/QsyEvMQrukGHb6noh9HqJcD8lOQ.png'),
    title: 'Direction',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'e42',
    routePath: '/work/e42',
    kicker: 'Chasing Debt Without Pissing Off the Lawyers:',
    title: 'Architecting Human-in-the-Loop AI for E42',
    subtitleLead: "Let's be honest:",
    subtitle:
      'Enterprise software usually kills good design with cluttered tables and outdated menus. Still, you cannot "move fast and break things" when millions of dollars are at stake.',
    tags: ['Enterprise AI', 'Accounts Receivable', 'Human-in-the-Loop'],
    heroImage: withBase('/assets/e42-managers-workspace.png'),
    heroCaption:
      'Manager’s Workspace , the AR manager landing view: collection targets, portfolio performance, team workload and operational alerts in a single hub. (This is Concept UI Design, Original UI is under NDA)',
    thumbnailImage: withBase('/assets/e42-logo.png'),
    externalLinkLabel: 'Visit E42',
    externalLinkUrl: 'https://neil.e42.ai/',
    services: 'UI/UX Design Intern — Enterprise Desktop Web (SaaS)',
    stack: 'Figma, design.md, Agent Skills, Codex QA',
    timeline: '6 Months',
    snapshot: {
      heading: 'The Executive Snapshot',
      items: [
        { label: 'Role', value: 'UI/UX Design Intern' },
        { label: 'Company', value: 'E42.ai (Enterprise AI Automation)' },
        { label: 'Timeline', value: '6 Months' },
        { label: 'Platform', value: 'Enterprise Desktop Web (SaaS)' },
        {
          label: 'Team Members',
          value:
            'Aditya Bhardwaj (UI/UX Designer) — Virochani Dixit (UX Lead) — Shravani Jogi (UI/UX Designer)',
          wide: true,
        },
      ],
      win: {
        label: 'The Win:',
        bullets: [
          {
            label: 'Unified SAP Data:',
            text: 'Built one AI-assisted dashboard pulling directly from legacy SAP systems.',
          },
          {
            label: 'Focused Access:',
            text: 'Enforced strict Role-Based Access Control (RBAC) to end daily SAP headaches for global collectors.',
          },
          {
            label: 'Legal Safety:',
            text: 'Added mandatory human review gates so AI never threatens Fortune 500 clients by mistake.',
          },
        ],
      },
    },
    sections: [
      {
        id: 'million-dollar-headache',
        heading: 'The Million-Dollar Headache',
        headingMuted: ' (The Problem We Solved)',
        richBullets: [
          {
            label: 'Data Overload:',
            text: 'Collectors managed multi-currency invoices across clunky, legacy SAP systems.',
          },
          {
            label: 'Decision Paralysis:',
            text: 'Staff wasted hours figuring out who to email and which language to use.',
          },
          {
            label: 'The Goal:',
            text: 'Unify fragmented global billing and speed up collections without breaking strict finance rules.',
          },
        ],
        mutedNote:
          'The Catch: The business wanted to unleash an “AI Co-Worker” to automate debt collection and speed up recovery. But unchecked AI automation in fintech is a ticking time bomb. How do we unify fragmented international billing data into a slick operational hub without letting the AI autonomously trigger erroneous demand letters and cause a PR disaster?',
      },
      {
        id: 'guardrails',
        heading: 'The Guardrails',
        headingMuted: " (Because You Can't Just Break Fintech)",
        paragraphs: [
          'Pretty UI was not enough. I designed around strict global business rules and tough backend limits.',
        ],
        groups: [
          {
            label: 'Two User Types',
            columns: 2,
            cards: [
              {
                title: 'The Collector',
                body: 'Needs a simple, local task list tied only to their assigned inbox. Showing global data overwhelms them.',
              },
              {
                title: 'The Manager',
                body: 'Needs the big picture. They track missed deadlines, team risks, and urgent red flags (like a $50K invoice about to fail).',
              },
            ],
          },
          {
            label: 'System Guardrails:',
            columns: 3,
            cards: [
              {
                title: 'Multi-Currency',
                body: 'We had to display native Document Currency alongside converted USD natively in the same grid.',
              },
              {
                title: 'Simplify SAP',
                body: 'Turn complex SAP "Business Day 2" (BD2) rules into plain, readable text.',
              },
              {
                title: 'Human Review Is Mandatory',
                body: 'Unchecked AI automation in fintech is a ticking time bomb.',
              },
            ],
          },
        ],
      },
      {
        id: 'messy-middle',
        heading: 'The Messy Middle:',
        headingMuted: ' When AI Got a Little Too Confident',
        subheading: 'Balancing AI speed with legal safety.',
        richBullets: [
          {
            label: 'The Initial Plan:',
            text: 'Engineers built the AI to write and send debt-collection emails on its own.',
          },
          {
            label: 'The Risk:',
            text: 'Testing with internal experts showed full automation was a massive legal hazard. If AI hallucinates on a disputed invoice and sends a legal threat, the company gets sued.',
          },
          {
            label: 'The Pivot:',
            text: 'We documented the risk and redesigned the system to remove full autonomy.',
          },
        ],
        matrix: {
          headers: [
            'What We Initially Tested',
            'Why It Imploded',
            'The Architecture We Shipped',
          ],
          highlightCol: 2,
          rows: [
            [
              {
                title: 'Full AI Autonomy',
                body: 'AI generates and sends follow-up emails automatically upon SLA breach.',
              },
              {
                title: 'Lawsuit Material',
                body: 'AI hallucinates on disputed invoices or local legal holds, drafting illegal demand letters.',
              },
              {
                title: 'Human-in-the-Loop Gating',
                body: 'AI prepares the draft and consolidated invoice table, but the UI physically locks dispatch behind a mandatory human review.',
              },
            ],
            [
              {
                title: 'Global Data Access',
                body: 'Collectors see a master list of all regional overdue accounts.',
              },
              {
                title: 'Data Vomit & Paralysis',
                body: 'Users were overwhelmed by cross-border data they had no authority to action.',
              },
              {
                title: 'Strict RBAC & GMB Routing',
                body: 'Views strictly filtered by assigned Clerk Abbreviation ID and Company Code.',
              },
            ],
          ],
        },
        images: [
          {
            src: withBase('/assets/e42-active-worklist.png'),
            alt: 'Active Worklist — the shipped collector view UI',
            caption:
              'Active Worklist , the shipped collector view: tasks scoped by assigned collector and company code, with team, country, preferred language and invoice currency held in one grid. (This is Concept UI Design, Original UI is under NDA)',
          },
        ],
      },
      {
        id: 'production-showcase',
        heading: 'The Shiny Stuff (Production Showcase)',
        paragraphs: [
          'Instead of a generic dashboard, I treated the UI as a modular risk-translation engine.',
        ],
        subsections: [
          {
            id: 'dispute-management',
            heading: '1. Turning Data into Panic Levels (Dispute Management)',
            image: {
              src: withBase('/assets/e42-dispute-management.png'),
              alt: 'Dispute & Exception Management UI with annotated SLA risk matrix and metric cards',
            },
            numberedCallouts: [
              {
                number: '1',
                title: 'The SLA Risk Matrix:',
                body: 'Abstracted raw SAP “days overdue” data into a strict semantic token system. Aging buckets were mapped directly to visual urgency, because “Unresolved at 7+ days” needs to scream High-Risk Red.',
              },
              {
                number: '2',
                title: 'Actionable Cash Isolation:',
                body: 'Engineered distinct metric cards separating Outstanding Collectible (clean, actionable money) from the Pending Target (overall monthly goal), stopping collectors from wasting time chasing legally frozen cash.',
              },
            ],
          },
          {
            id: 'email-communication-center',
            heading: '2. The Email & Communication Center',
            image: {
              src: withBase('/assets/e42-communication-tracking.png'),
              alt: 'Communication Tracking ledger UI',
            },
            numberedCallouts: [
              {
                number: '3',
                title: 'Inline Dual-Pane Translation:',
                body: "Designed a seamless translation toggle for inbound communications. Collectors can instantly switch between a customer's native language (e.g., Dutch) and the AI-translated English without copy-pasting into Google Translate like it's 2012.",
              },
              {
                number: '4',
                title: 'The Manual Execution Gate:',
                body: 'Designed the “Review & Send” interaction pattern. The AI does the heavy lifting of populating the data table and drafting the Demand Letter, but the system architecture physically prohibits dispatch without a human clicking “Send.”',
              },
            ],
          },
        ],
      },
      {
        id: 'system-architecture-ai-ops',
        eyebrow: 'SYSTEM ARCHITECTURE & AI OPS',
        heading: 'Making the Design System AI-Readable (design.md & Agent Skills)',
        paragraphs: [
          'When I joined E42, the design system was half-built. I helped complete the core component library, then authored machine-readable design.md specs and AI Agent Skill files so LLMs can generate token-accurate screens without breaking our UI.',
        ],
        aiOpsTerminal: {
          terminalTitle: 'design.md + SKILL.md',
          terminalBadge: 'AGENT RULES',
          terminalLines: [
            { num: '01', line: 'grid: 8pt strict' },
            { num: '02', line: 'tokens: semantic-only, zero raw hex' },
            { num: '03', line: 'components: E42_Core_Library' },
            { num: '04', line: 'safety: enforce HITL locks' },
          ],
          terminalCaption:
            'Translated Figma variables and layout rules into structured Markdown context for Claude MCP and AI agents.',
        },
      },
      {
        id: 'payoff',
        heading: "The Payoff & What I'd Do Differently",
        paragraphs: [
          'By aligning behavioral psychology with strict enterprise constraints, we shipped a system that successfully merged generative AI with legacy fintech operations, without burning the house down.',
        ],
        cardGrid: {
          columns: 2,
          cards: [
            {
              title: 'Systemic QA Protocol:',
              body: "We didn't just cross our fingers. We established a dual-track QA pipeline: using Figma strictly for Design System variable auditing, while deploying Codex for automated E2E functional testing against the BRD.",
            },
            {
              title: 'Risk Mitigation:',
              body: 'The “No Autonomous Auto-Send” architecture ensured absolute zero compliance violations in automated dispatch logic during proxy simulations.',
            },
          ],
        },
        highlightBanner: {
          title: 'AI-Ready Design Ops:',
          body: 'Instead of constantly fixing detached instances and rogue hex codes from AI screens, I engineered design.md specs and Agent Skill files—turning our design system into a reusable prompt engine.',
        },
      },
    ],
  },
  {
    slug: 'irctc',
    routePath: '/work/irctc',
    title: 'IRCTC — Making IRCTC Tatkal Booking Fair and Crash-Free',
    subtitle:
      "Fixing India's 10:00 AM train rush by letting travelers save passenger & UPI details early and wait in a fair queue.",
    tags: ['System Design', 'Hackathon Prototype'],
    heroImage: withBase('/assets/irctc-logo.png'),
    thumbnailImage: withBase('/assets/irctc-logo.png'),
    embedUrl: withBase('/irctc-case-study/index.html'),
    externalLinkLabel: 'Visit Prototype',
    externalLinkUrl: 'https://o2aadi.github.io/IRCTC-Tatkal-Ticket-Booking/',
    services: 'UX Research, Information Architecture, Interaction Design, Prototyping',
    stack: 'Figma, Interactive Flows, HTML/CSS Prototype',
    timeline: '7 Days (Hackathon)',
    sections: [
      {
        id: 'overview',
        heading: 'Overview',
        paragraphs: [
          'Every morning at 10:00 AM, 3 to 5+ lakh people open IRCTC at the exact same time, while automated bots drive up to 50% of early login attempts and busy trains sell out in 30–120 seconds.',
        ],
      },
    ],
  },
  {
    slug: 'sprout-and-crate',
    routePath: '/work/sprout-and-crate',
    title: 'Sprout & Crate — Value-First iOS Grocery Onboarding',
    subtitle: 'A farm-to-door grocery flow that lets people build their box before they sign up.',
    tags: ['iOS Onboarding', 'UX Research & Motion', 'Interactive Prototype'],
    heroImage: withBase('/assets/sprout-crate-logo.svg'),
    thumbnailImage: withBase('/assets/sprout-crate-logo.svg'),
    embedUrl: withBase('/sprout-and-crate-case-study/index.html'),
    externalLinkLabel: 'Open Sprout & Crate Prototype',
    externalLinkUrl: withBase('/sprout-and-crate-case-study/prototype/index.html'),
    services: 'UX Research, Motion & Prototype',
    stack: 'iOS Prototype, GSAP Motion, WCAG Contrast Audit',
    timeline: '1 Month',
    sections: [
      {
        id: 'overview',
        heading: 'Overview',
        paragraphs: [
          'Most grocery apps hit new shoppers with a login wall first. Sprout & Crate flips that order: shoppers check delivery early, personalize diet and meal counts, and preview or swap their first box before creating an account.',
        ],
      },
    ],
  },
];

export const ABOUT_DATA = {
  name: 'Aditya Bharadwaj',
  role: 'UI/UX and Product Designer',
  photo: withBase('/assets/aNu90zOugU18yXIDfeiOXDqR4VY.jpg'),
  educationTitle: 'Education',
  degree: 'B.Des in Product Design | MIT WPU, Pune',
  graduationDate: 'July 2027',
  focus: 'Focusing on System Design and UX Research.',
  keyProjects: [
    {
      name: 'CareSense:',
      description: 'Health dashboard for senior care (UX/Systems).',
    },
    {
      name: 'Tracuum:',
      description:
        'Currently mapping and refining complex system design requirements for logistics-focused digital infrastructure.',
    },
    {
      name: 'Invisia:',
      description:
        'Designed an AI-powered interview assistant. Focused on UX flows to streamline candidate preparation and reduce friction in high-stakes environments.',
    },
  ],
};
