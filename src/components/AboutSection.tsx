import { ABOUT_DATA, SITE_META } from '../data/portfolio';

export function AboutSection() {
  return (
    <section className="section-wrapper about-section" id="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-image-col">
            <div className="about-photo-card">
              <img src={ABOUT_DATA.photo} alt={ABOUT_DATA.name} className="about-photo-img" />
              <div className="about-photo-overlay">
                <p className="type-body" style={{ color: '#000', textAlign: 'right' }}>
                  <strong>{ABOUT_DATA.name}</strong>
                </p>
              </div>
            </div>

            <div className="about-bottom-meta">
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="about-linkedin-link"
              >
                <svg viewBox="0 0 256 256" width="20" height="20" fill="currentColor">
                  <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
                </svg>
              </a>
              <p className="type-small" style={{ textAlign: 'right' }}>
                {ABOUT_DATA.role}
              </p>
            </div>
          </div>

          <div className="about-text-col">
            <div className="about-text-inner">
              <div className="about-prose">
                <h4 className="type-h4" style={{ marginBottom: 4 }}>
                  <strong>{ABOUT_DATA.educationTitle}</strong>
                </h4>
                <h4 className="type-h4" style={{ marginBottom: 20 }}>
                  <strong>{ABOUT_DATA.degree}</strong>{' '}
                  <em style={{ fontWeight: 400 }}>{ABOUT_DATA.graduationDate}</em>
                </h4>

                <ul className="about-list type-body">
                  <li>
                    <p>{ABOUT_DATA.focus}</p>
                  </li>
                  <li>
                    <p>
                      <strong>Key Projects:</strong>
                    </p>
                    <ul className="about-sublist">
                      {ABOUT_DATA.keyProjects.map((proj) => (
                        <li key={proj.name}>
                          <p>
                            <strong style={{ color: '#000' }}>{proj.name}</strong> {proj.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </div>

              <div className="about-book-icon" aria-hidden="true">
                <svg viewBox="0 0 256 256" width="24" height="24" fill="#ff3700">
                  <path d="M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-8,160H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40H200Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
