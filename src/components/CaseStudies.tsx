import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolio';

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const logoVariantClass =
    study.slug === 'e42'
      ? 'is-logo-cobalt'
      : study.slug === 'irctc'
        ? 'is-logo-light'
        : study.slug === 'sprout-and-crate'
          ? 'is-logo-forest'
          : '';

  return (
    <Link to={study.routePath} className="case-card">
      <div className={`case-card-image-box ${logoVariantClass}`}>
        <img
          src={study.thumbnailImage ?? study.heroImage}
          alt={study.title}
          className={`case-card-img ${logoVariantClass ? 'is-logo' : ''}`}
        />
      </div>

      <div className="case-card-info">
        <h4 className="case-card-title type-h4">{study.title}</h4>
        <div className="case-card-tags">
          {study.tags.map((tag) => (
            <span key={tag} className="case-tag-pill">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export function CaseStudies() {
  return (
    <section className="section-wrapper work-section" id="work">
      <div className="work-container">
        <div className="work-heading-content">
          <div className="section-tag">
            <div className="section-tag-line-left" />
            <h4 className="type-h4-serif">My Projects</h4>
            <div className="section-tag-line-right" />
          </div>
          <h2 className="type-h2" style={{ textAlign: 'center', color: '#000' }}>
            Recent Case Studies
          </h2>
        </div>

        <motion.div
          className="work-grid"
          initial={{ opacity: 0.001, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.7, ease: [0.44, 0, 0.56, 1] }}
        >
          {CASE_STUDIES.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
