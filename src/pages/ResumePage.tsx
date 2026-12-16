import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mascot } from 'page-mascot';
import { withBase } from '../utils/paths';
import { SITE_META } from '../data/portfolio';
import { MinimalFooter } from '../components/MinimalFooter';

const SKILLS = [
  {
    label: 'Research',
    items: [
      'User Interviews',
      'Usability Testing',
      'Behavioral Mapping',
      'Competitive Analysis',
      'Heuristic Evaluation',
    ],
  },
  {
    label: 'Tools',
    items: [
      'Figma',
      'Miro',
      'Adobe Creative Suite',
      'Fusion 360',
      'AutoCAD',
      'Rive',
      'Lottiefiles',
      'Notion',
    ],
  },
  {
    label: 'Frameworks',
    items: [
      'Design Thinking',
      'Information Architecture',
      'Systems Thinking',
      'Wireframing',
      'Rapid Prototyping',
    ],
  },
];

const WORK_EXPERIENCE = [
  {
    role: 'UI/UX Intern',
    company: 'E42.AI',
    period: 'May 2026 – Nov 2026',
    location: 'Remote',
    summary:
      'Designed a complex financial product for 2 different user personas, organizing heavy data tables and dashboard layouts to ensure users can scan and complete daily tasks without cognitive overload.',
  },
  {
    role: 'Product Designer & Strategist',
    company: 'Invisia AI',
    period: 'Dec 2025 – Feb 2026',
    location: 'Remote',
    summary:
      'Overhauled the monetization UI and pricing architecture, restructuring credit packages (from 1, 5, 9 to a strategic 1, 3, 5 interview model) to reduce user decision fatigue and drive an 10% increase in targeted subscription sales.',
  },
  {
    role: 'Budget Head & Organizer (College Event)',
    company: 'Design XPO 2026',
    period: 'Oct 2025 – May 2025',
    location: 'MIT-WPU, Pune',
    summary:
      'Directed the financial strategy for a large-scale design expo with a projected budget of ₹50L; implemented itemized procurement protocols for 15+ academic pavilions, resulting in a 15% reduction in projected costs through strategic resource allocation.',
  },
];

const RESUME_PROJECTS = [
  {
    title: 'Crypto Payments — Positive Friction & Address Poisoning',
    tags: ['Fintech', 'UX Research'],
    summary:
      "Reduced critical crypto transaction errors by 95% in validation testing by designing a verification flow that uses 'positive friction' to intercept address poisoning scams.",
  },
  {
    title: 'CareSense — Health Dashboard for Senior Care',
    tags: ['UX Research', 'Systems Design'],
    summary:
      'Designed a dual-interface health ecosystem that reduced caregiver anxiety by 30% through a Predictive Risk Scoring system.',
  },
  {
    title: 'Tracuum — Modular Grooming Kit',
    tags: ['User Research', 'Industrial Design'],
    summary:
      'Synthesized primary research from 17 participants to identify a major "cleanup gap" affecting 94% of users, leading to the design of a modular hair-collection ecosystem with a 24/25 PUGH validation score for technical feasibility and hygiene.',
  },
];

export function ResumePage() {
  return (
    <div className="resume-page-root">
      <div className="resume-topbar print-hidden">
        <Link to="/" className="resume-back-pill" aria-label="Back to portfolio">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
            <path
              d="M12.5 8H3.5M3.5 8L7.25 4.25M3.5 8L7.25 11.75"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="resume-print-btn"
          aria-label="Print or save resume as PDF"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
            <path
              d="M4 5.5V2.5H12V5.5M4 11.5H2.75C2.06 11.5 1.5 10.94 1.5 10.25V7.25C1.5 6.56 2.06 6 2.75 6H13.25C13.94 6 14.5 6.56 14.5 7.25V10.25C14.5 10.94 13.94 11.5 13.25 11.5H12M4 9.5H12V13.5H4V9.5Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Print / PDF</span>
        </button>
      </div>

      <motion.main
        className="resume-container"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="resume-header">
          <div className="resume-mascot-wrap">
            <Mascot
              directions={withBase('/mascots/user-mascot-directions.webp')}
              reactions={withBase('/mascots/user-mascot-reactions.webp')}
              size={140}
              label="Interactive cursor-tracking mascot"
            />
          </div>
          <h1 className="resume-name">Aditya Bhardwaj</h1>
          <p className="resume-role">UX Researcher &middot; Product Designer</p>

          <div className="resume-contact-row">
            <a href="tel:+919555507893" className="resume-contact-item">
              +91-9555507893
            </a>
            <span className="resume-sep" aria-hidden="true">
              &middot;
            </span>
            <a href="mailto:aditya.bhardwaj7448@gmail.com" className="resume-contact-item">
              aditya.bhardwaj7448@gmail.com
            </a>
            <span className="resume-sep" aria-hidden="true">
              &middot;
            </span>
            <a
              href={SITE_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-contact-item is-link"
            >
              LinkedIn
            </a>
            <span className="resume-sep" aria-hidden="true">
              &middot;
            </span>
            <Link to="/" className="resume-contact-item is-link">
              Portfolio
            </Link>
          </div>
        </header>

        <section className="resume-section" aria-label="Summary">
          <h2 className="resume-section-title">Summary</h2>
          <p className="resume-summary-text">
            UX Researcher with experience across fintech, AI, and healthcare. I bring a research-first
            approach to every design problem.
          </p>
        </section>

        <section className="resume-section" aria-label="Education">
          <h2 className="resume-section-title">Education</h2>
          <div className="resume-entry">
            <div className="resume-entry-top">
              <div>
                <h3 className="resume-entry-title">MIT-WPU, Pune</h3>
                <p className="resume-entry-sub">B.Des in Product Design</p>
              </div>
              <span className="resume-entry-meta">Aug 2023 – Jul 2027</span>
            </div>
            <p className="resume-entry-desc">
              CGPA: 8.10 (Sem 5) &middot; Specialization: Product Design, UX Research &amp; Systems
              Design
            </p>
          </div>
        </section>

        <section className="resume-section" aria-label="Skills and Tools">
          <h2 className="resume-section-title">Skills &amp; Tools</h2>
          <div className="resume-skills-grid">
            {SKILLS.map((group) => (
              <div key={group.label} className="resume-skill-row">
                <span className="resume-skill-label">{group.label}</span>
                <div className="resume-skill-pills">
                  {group.items.map((skill) => (
                    <span key={skill} className="resume-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-label="Work Experience">
          <h2 className="resume-section-title">Work Experience</h2>
          <div className="resume-stack">
            {WORK_EXPERIENCE.map((item) => (
              <article key={`${item.company}-${item.role}`} className="resume-entry">
                <div className="resume-entry-top">
                  <div>
                    <h3 className="resume-entry-title">
                      {item.role} <span className="resume-entry-org">— {item.company}</span>
                    </h3>
                  </div>
                  <span className="resume-entry-meta">
                    {item.period} &middot; {item.location}
                  </span>
                </div>
                <p className="resume-entry-desc">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-label="Projects">
          <h2 className="resume-section-title">Projects</h2>
          <div className="resume-stack">
            {RESUME_PROJECTS.map((proj) => (
              <article key={proj.title} className="resume-entry">
                <div className="resume-entry-top">
                  <h3 className="resume-entry-title">{proj.title}</h3>
                  <div className="resume-project-tags">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="resume-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="resume-entry-desc">{proj.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-label="Certifications">
          <h2 className="resume-section-title">Certifications</h2>
          <div className="resume-stack" style={{ gap: 8 }}>
            <p className="resume-entry-desc">
              <strong>Google UX Design Certificate (3 courses)</strong> — Coursera
            </p>
            <p className="resume-entry-desc">
              <strong>Design Thinking</strong> — University of Sydney
            </p>
            <p className="resume-entry-desc">
              <strong>Graphic Design</strong> — AAFT
            </p>
          </div>
        </section>

        <section className="resume-section" aria-label="Leadership">
          <h2 className="resume-section-title">Leadership</h2>
          <div className="resume-entry">
            <div className="resume-entry-top">
              <h3 className="resume-entry-title">
                Junior Division Captain <span className="resume-entry-org">— NCC</span>
              </h3>
              <span className="resume-entry-meta">May 2014 – Mar 2017</span>
            </div>
            <p className="resume-entry-desc">
              Led 300 cadets over 3 years — managed scheduling, drills, and team performance for
              one of the largest junior divisions in the cohort.
            </p>
          </div>
        </section>
      </motion.main>

      <div className="print-hidden">
        <MinimalFooter />
      </div>
    </div>
  );
}
