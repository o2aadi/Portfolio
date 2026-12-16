import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { CASE_STUDIES } from '../data/portfolio';
import { CaseStudyCard } from '../components/CaseStudies';
import { MinimalFooter } from '../components/MinimalFooter';
import { SproutExpandingFooter } from '../components/SproutExpandingFooter';
import { NotFoundPage } from './NotFoundPage';

const EMBED_INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .sim-btn, input, select, summary, [data-proto-target], [data-node]';

function attachIframeCursorBridge(frameEl: HTMLIFrameElement, rootFrameEl: HTMLIFrameElement) {
  try {
    const doc = frameEl.contentDocument;
    if (!doc) return;

    if (!doc.getElementById('portfolio-cursor-bridge-style')) {
      const styleEl = doc.createElement('style');
      styleEl.id = 'portfolio-cursor-bridge-style';
      styleEl.textContent =
        'html.hide-native-cursor *, html.hide-native-cursor *::before, html.hide-native-cursor *::after { cursor: none !important; } html.hide-native-cursor input[type="text"], html.hide-native-cursor textarea { cursor: text !important; }';
      doc.head?.appendChild(styleEl);
    }

    if (document.documentElement.classList.contains('has-custom-cursor')) {
      doc.documentElement.classList.add('hide-native-cursor');
    }

    if ((doc as Document & { _cursorBridged?: boolean })._cursorBridged) return;
    (doc as Document & { _cursorBridged?: boolean })._cursorBridged = true;

    const toParentCoords = (clientX: number, clientY: number) => {
      const rootRect = rootFrameEl.getBoundingClientRect();
      if (frameEl === rootFrameEl) {
        return { x: rootRect.left + clientX, y: rootRect.top + clientY };
      }
      const nestedRect = frameEl.getBoundingClientRect();
      const scaleX = frameEl.offsetWidth ? nestedRect.width / frameEl.offsetWidth : 1;
      const scaleY = frameEl.offsetHeight ? nestedRect.height / frameEl.offsetHeight : 1;
      return {
        x: rootRect.left + nestedRect.left + clientX * scaleX,
        y: rootRect.top + nestedRect.top + clientY * scaleY,
      };
    };

    const dispatch = (type: 'move' | 'down' | 'up', e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const { x, y } = toParentCoords(e.clientX, e.clientY);
      const target = e.target as Element | null;
      window.dispatchEvent(
        new CustomEvent('customcursor:proxy', {
          detail: {
            type,
            x,
            y,
            interactive: Boolean(target?.closest(EMBED_INTERACTIVE_SELECTOR)),
          },
        }),
      );
    };

    doc.addEventListener('pointermove', (e) => dispatch('move', e as PointerEvent), { passive: true });
    doc.addEventListener('pointerdown', (e) => dispatch('down', e as PointerEvent), { passive: true });
    doc.addEventListener('pointerup', (e) => dispatch('up', e as PointerEvent), { passive: true });
  } catch {
    // Ignore cross-origin frames
  }
}

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  const embedRef = useRef<HTMLIFrameElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsScrolled(false);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, [slug]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleEmbedLoad = useCallback(() => {
    const iframe = embedRef.current;
    if (!iframe) return;

    cleanupRef.current?.();

    const syncEmbed = () => {
      try {
        const doc = iframe.contentDocument;
        if (!doc || !doc.body) return;
        const bodyTop = doc.body.getBoundingClientRect().top;
        let maxBottom = 0;
        Array.from(doc.body.children).forEach((child) => {
          const tag = child.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK') return;
          const rect = child.getBoundingClientRect();
          if (rect.height > 0) {
            maxBottom = Math.max(maxBottom, rect.bottom - bodyTop);
          }
        });
        const nextHeight = Math.max(Math.ceil(maxBottom), doc.body.scrollHeight);
        if (nextHeight > 200) {
          iframe.style.height = `${nextHeight}px`;
        }

        attachIframeCursorBridge(iframe, iframe);
        doc.querySelectorAll('iframe').forEach((child) => {
          attachIframeCursorBridge(child, iframe);
          if (!(child as HTMLIFrameElement & { _bridgeLoadBound?: boolean })._bridgeLoadBound) {
            (child as HTMLIFrameElement & { _bridgeLoadBound?: boolean })._bridgeLoadBound = true;
            child.addEventListener('load', () => {
              attachIframeCursorBridge(child, iframe);
              setTimeout(syncEmbed, 60);
            });
          }
        });
      } catch {
        // Ignore cross-origin restrictions
      }
    };

    syncEmbed();

    const timers = [120, 400, 900, 1800, 3000].map((delay) => window.setTimeout(syncEmbed, delay));

    let resizeObserver: ResizeObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    try {
      const doc = iframe.contentDocument;
      if (doc?.body) {
        resizeObserver = new ResizeObserver(syncEmbed);
        resizeObserver.observe(doc.body);
        mutationObserver = new MutationObserver(syncEmbed);
        mutationObserver.observe(doc.body, {
          childList: true,
          subtree: true,
          attributes: true,
        });
      }
    } catch {
      // Ignore observer fallback errors
    }

    cleanupRef.current = () => {
      timers.forEach((id) => window.clearTimeout(id));
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  if (!study) {
    return <NotFoundPage />;
  }

  const otherStudies = CASE_STUDIES.filter((c) => c.slug !== study.slug);

  const isEditorial = Boolean(study.snapshot || study.embedUrl);

  return (
    <div className={`page-root ${isEditorial ? 'is-editorial' : ''}`}>
      {!isEditorial && (
        <>
          <div className="global-noise" />
          <div className="page-bg-rays">
            <div className="ray ray-1" />
            <div className="ray ray-2" />
            <div className="ray ray-3" />
            <div className="ray ray-4" />
            <div className="ray ray-5" />
          </div>
        </>
      )}

      <Link
        to="/#work"
        className={`case-back-btn ${isScrolled ? 'is-compact' : ''}`}
        aria-label="Back to projects"
      >
        <svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
        </svg>
        <motion.span
          className="case-back-label"
          initial={false}
          animate={{
            width: isScrolled ? 0 : 'auto',
            opacity: isScrolled ? 0 : 1,
            marginLeft: isScrolled ? 0 : 8,
          }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          Back
        </motion.span>
      </Link>

      <main className="page-main">
        <section className={`section-wrapper case-detail-hero ${study.embedUrl ? 'has-embed' : ''}`}>
          <div className="case-detail-container">

            {study.embedUrl ? (
              <div className="case-embed-wrap">
                <iframe
                  ref={embedRef}
                  src={study.embedUrl}
                  title={study.title}
                  className="case-embed-iframe"
                  scrolling="no"
                  onLoad={handleEmbedLoad}
                />
              </div>
            ) : (
              <>
                <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="case-detail-header"
            >
              {study.kicker && <p className="case-detail-kicker">{study.kicker}</p>}
              <h2 className="type-h2" style={{ color: '#000' }}>
                {study.title}
              </h2>

              <div className="case-card-tags" style={{ justifyContent: 'flex-start' }}>
                {study.tags.map((t) => (
                  <span key={t} className="case-tag-pill case-tag-pill-solid">
                    {t}
                  </span>
                ))}
              </div>

              {study.subtitleLead ? (
                <div className="case-detail-lead-row">
                  <span className="case-detail-lead-label">{study.subtitleLead}</span>
                  <p className="case-detail-lead-copy">{study.subtitle}</p>
                </div>
              ) : (
                <h3 className="case-detail-subtitle">{study.subtitle}</h3>
              )}

              <div>
                <a
                  href={study.externalLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-external-btn"
                >
                  <strong>{study.externalLinkLabel}</strong>
                  <svg viewBox="0 0 256 256" width="16" height="16" fill="currentColor">
                    <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
                  </svg>
                </a>
              </div>
            </motion.div>

            {study.heroCaption ? (
              <figure className="case-detail-hero-figure">
                <div className="case-detail-hero-img-wrap">
                  <img src={study.heroImage} alt={study.title} className="case-detail-hero-img" />
                </div>
                <figcaption className="case-detail-hero-caption">{study.heroCaption}</figcaption>
              </figure>
            ) : (
              <div
                className={`case-detail-hero-img-wrap ${
                  study.slug === 'e42'
                    ? 'is-logo-cobalt'
                    : study.slug === 'irctc'
                      ? 'is-logo-light'
                      : ''
                }`}
              >
                <img
                  src={study.heroImage}
                  alt={study.title}
                  className={`case-detail-hero-img ${
                    study.slug === 'e42' || study.slug === 'irctc' ? 'is-logo' : ''
                  }`}
                />
              </div>
            )}

            {study.snapshot ? (
              <section className="case-snapshot-block" aria-label={study.snapshot.heading}>
                <h3 className="case-body-h3">{study.snapshot.heading}</h3>
                <div className="case-snapshot-grid">
                  {study.snapshot.items.map((item) => (
                    <div
                      key={item.label}
                      className={`case-stat-item ${item.wide ? 'is-wide' : ''}`}
                    >
                      <span className="case-snapshot-label">{item.label}</span>
                      <p className="case-snapshot-value">{item.value}</p>
                    </div>
                  ))}
                </div>
                {study.snapshot.win && (
                  <div className="case-snapshot-win">
                    <span className="case-snapshot-win-label">{study.snapshot.win.label}</span>
                    {study.snapshot.win.bullets ? (
                      <ul className="case-rich-ul is-compact">
                        {study.snapshot.win.bullets.map((b) => (
                          <li key={b.label}>
                            <strong>{b.label}</strong> {b.text}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="case-snapshot-win-text">{study.snapshot.win.text}</p>
                    )}
                  </div>
                )}
              </section>
            ) : (
              <div className="case-stats-grid">
                <div className="case-stat-item">
                  <h4 className="type-h4-serif">Services</h4>
                  <h4 className="type-h4" style={{ color: '#000' }}>
                    {study.services}
                  </h4>
                </div>
                <div className="case-stat-item">
                  <h4 className="type-h4-serif">Stack</h4>
                  <h4 className="type-h4" style={{ color: '#000' }}>
                    {study.stack}
                  </h4>
                </div>
                <div className="case-stat-item">
                  <h4 className="type-h4-serif">Timeline</h4>
                  <h4 className="type-h4" style={{ color: '#000' }}>
                    {study.timeline}
                  </h4>
                </div>
              </div>
            )}

            <article className="case-detail-body">
              {study.sections.map((sec) => (
                <div key={sec.id} className="case-body-block">
                  {sec.eyebrow && <span className="case-body-eyebrow">{sec.eyebrow}</span>}
                  {sec.heading && (
                    <h3 className="case-body-h3">
                      {sec.heading}
                      {sec.headingMuted && (
                        <span className="case-body-h3-muted">{sec.headingMuted}</span>
                      )}
                    </h3>
                  )}
                  {sec.subheading && <h4 className="case-body-subheading">{sec.subheading}</h4>}
                  {sec.leadParagraph && <p className="case-body-lead">{sec.leadParagraph}</p>}

                  {sec.richBullets && (
                    <ul className="case-rich-ul">
                      {sec.richBullets.map((item) => (
                        <li key={item.label}>
                          <strong>{item.label}</strong> {item.text}
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.mutedNote && <p className="case-body-muted-note">{sec.mutedNote}</p>}

                  {sec.paragraphs?.map((p, idx) => (
                    <p key={idx} className="case-body-p">
                      {p}
                    </p>
                  ))}

                  {sec.groups?.map((group) => (
                    <div key={group.label} className="case-group-block">
                      <h4 className="case-body-h4">{group.label}</h4>
                      <div className={`case-structured-grid cols-${group.columns}`}>
                        {group.cards.map((card) => (
                          <div key={card.title} className="case-structured-card">
                            <h5 className="case-structured-card-title">{card.title}</h5>
                            <p className="case-structured-card-body">{card.body}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {sec.matrix && (
                    <div className="case-matrix-wrap">
                      <div className="case-matrix-grid">
                        {sec.matrix.headers.map((header, cIdx) => (
                          <div
                            key={header}
                            className={`case-matrix-head ${
                              sec.matrix?.highlightCol === cIdx ? 'is-highlight' : ''
                            }`}
                          >
                            {header}
                          </div>
                        ))}
                        {sec.matrix.rows.map((row, rIdx) =>
                          row.map((cell, cIdx) => (
                            <div
                              key={`${rIdx}-${cIdx}`}
                              className={`case-matrix-cell ${
                                sec.matrix?.highlightCol === cIdx ? 'is-highlight' : ''
                              }`}
                            >
                              <h5 className="case-structured-card-title">{cell.title}</h5>
                              <p className="case-structured-card-body">{cell.body}</p>
                            </div>
                          )),
                        )}
                      </div>
                    </div>
                  )}

                  {sec.subsections?.map((sub) => (
                    <div key={sub.id} className="case-showcase-sub">
                      <h4 className="case-showcase-title">{sub.heading}</h4>
                      <figure className="case-body-figure is-showcase">
                        <img src={sub.image.src} alt={sub.image.alt} />
                        {sub.image.caption && <figcaption>{sub.image.caption}</figcaption>}
                      </figure>
                      {sub.numberedCallouts && (
                        <div className="case-callouts-grid">
                          {sub.numberedCallouts.map((item) => (
                            <div key={item.number} className="case-numbered-callout">
                              <span className="case-callout-badge">{item.number}</span>
                              <div className="case-callout-copy">
                                <h5 className="case-structured-card-title">{item.title}</h5>
                                <p className="case-structured-card-body">{item.body}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {sec.aiOpsTerminal && (
                    <div className="case-aiops-panel is-full">
                      <div className="case-aiops-terminal">
                        <div className="case-aiops-terminal-bar">
                          <span>{sec.aiOpsTerminal.terminalTitle}</span>
                          <span className="case-aiops-terminal-badge">
                            {sec.aiOpsTerminal.terminalBadge}
                          </span>
                        </div>
                        <div className="case-aiops-terminal-lines">
                          {sec.aiOpsTerminal.terminalLines.map((row) => (
                            <div key={row.num} className="case-aiops-terminal-row">
                              <span className="case-aiops-line-num">{row.num}</span>
                              <span className="case-aiops-line-code">{row.line}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p className="case-aiops-caption">{sec.aiOpsTerminal.terminalCaption}</p>
                    </div>
                  )}

                  {sec.cardGrid && (
                    <div className={`case-structured-grid cols-${sec.cardGrid.columns}`}>
                      {sec.cardGrid.cards.map((card) => (
                        <div key={card.title} className="case-structured-card">
                          <h5 className="case-structured-card-title">{card.title}</h5>
                          <p className="case-structured-card-body">{card.body}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.highlightBanner && (
                    <div className="case-snapshot-win is-banner">
                      <span className="case-snapshot-win-label">{sec.highlightBanner.title}</span>
                      <p className="case-snapshot-win-text">{sec.highlightBanner.body}</p>
                    </div>
                  )}

                  {sec.table && (
                    <div className="case-table-wrap">
                      <table className="case-table">
                        <thead>
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="case-body-ul">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.codeCompare && (
                    <div className="case-code-compare">
                      {sec.codeCompare.map((item) => (
                        <div key={item.label} className="case-code-row">
                          <span className="case-code-label">{item.label}:</span>
                          <code className="case-code-value">{item.value}</code>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.callout && <blockquote className="case-callout">{sec.callout}</blockquote>}

                  {sec.images && (
                    <div
                      className={`case-body-images ${sec.images.length > 1 ? 'is-grid' : ''}`}
                    >
                      {sec.images.map((img, idx) => (
                        <figure key={idx} className="case-body-figure">
                          <img src={img.src} alt={img.alt || study.title} />
                          {img.caption && <figcaption>{img.caption}</figcaption>}
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </article>
              </>
            )}

            <div className="case-more-projects">
              <div className="case-more-header">
                <span className="case-more-eyebrow">See also</span>
                <h2 className="case-more-title">More Projects</h2>
              </div>

              <div className="case-more-grid">
                {otherStudies.map((other) => (
                  <CaseStudyCard key={other.slug} study={other} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {study.slug === 'sprout-and-crate' && <SproutExpandingFooter embedRef={embedRef} />}
      </main>

      <MinimalFooter />
    </div>
  );
}
