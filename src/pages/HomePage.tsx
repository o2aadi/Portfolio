import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { CaseStudyDocCard, type MinimalCaseStudyCardData } from '../components/CaseStudyDocCard';
import { CursorEyesCharacter } from '../components/CursorEyesCharacter';
import { InteractiveBackground } from '../components/InteractiveBackground';
import { MinimalFooter } from '../components/MinimalFooter';
import { CASE_STUDIES } from '../data/portfolio';
import { withBase } from '../utils/paths';

const FEATURED_CASE_CARDS: MinimalCaseStudyCardData[] = [
  {
    slug: 'sprout-and-crate',
    company: 'Sprout & Crate',
    companySub: 'Value-First iOS Grocery',
    project: 'Farm-to-Door Box Onboarding',
    shortLabel: 'Sprout & Crate',
    shortSub: 'iOS Onboarding · 1 Month',
    timeline: '1 Month',
    role: 'UX Research & Motion',
    category: 'iOS · Grocery',
    logoSrc: withBase('/assets/sprout-crate-logo.svg'),
    variant: 'forest',
  },
  {
    slug: 'e42',
    company: 'E42.ai',
    companySub: 'Enterprise AI Automation',
    project: 'Architecting Human-in-the-Loop AI',
    shortLabel: 'E42',
    shortSub: 'Enterprise AI · 6 Months',
    timeline: CASE_STUDIES.find((c) => c.slug === 'e42')?.timeline ?? '6 Months',
    role: 'UI/UX Design Intern',
    category: 'Enterprise AI',
    logoSrc: withBase('/assets/e42-logo.png'),
    variant: 'cobalt',
  },
  {
    slug: 'irctc',
    company: 'IRCTC',
    companySub: 'Indian Railways Booking',
    project: 'Tatkal Smart Booking',
    shortLabel: 'IRCTC',
    shortSub: 'Tatkal UX · 7 Days (Hackathon)',
    timeline: CASE_STUDIES.find((c) => c.slug === 'irctc')?.timeline ?? '7 Days (Hackathon)',
    role: 'Product Designer',
    category: 'System Design',
    logoSrc: withBase('/assets/irctc-logo.png'),
    variant: 'light',
  },
];

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="minimal-root">
      <InteractiveBackground />
      <Link to="/resume" className="minimal-resume-btn" aria-label="View resume">
        <span>Resume</span>
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
          <path
            d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
      <main className="minimal-main">
        {/* 1. Full-Viewport Centered Hero — ends at scroll arrow */}
        <section className="minimal-hero" aria-label="Introduction">
          <motion.div
            className="minimal-hero-stack"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="minimal-greeting">Hi, I&apos;m Aditya</p>

            <h1 className="minimal-headline">UI/UX Designer</h1>

            <p className="minimal-tagline">
              &ldquo;I&apos;ll make users an interface they can&apos;t refuse. Then I&apos;ll deploy
              it.&rdquo;
            </p>

            <div className="minimal-eyes-stage">
              <CursorEyesCharacter greeting="Hello👋" />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={scrollToWork}
            className="minimal-arrow-cue"
            aria-label="Scroll to best work"
          >
            <motion.svg
              viewBox="0 0 16 16"
              width="14"
              height="14"
              fill="none"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              <path
                d="M8 3V13M8 13L4.25 9.25M8 13L11.75 9.25"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
          </button>
        </section>

        {/* 2. Best Work — Revealed on Scroll Below the Hero */}
        <motion.section
          id="work"
          className="minimal-work-section"
          aria-label="Best work"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="minimal-work-header">
            <h2 className="minimal-work-title">Best work</h2>
          </div>

          <div className="minimal-dock-stage">
            {FEATURED_CASE_CARDS.map((item) => (
              <CaseStudyDocCard key={item.slug} item={item} />
            ))}
          </div>
        </motion.section>
      </main>

      <MinimalFooter />
    </div>
  );
}
