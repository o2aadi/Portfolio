import { motion } from 'framer-motion';
import { SITE_META } from '../data/portfolio';
import { withBase } from '../utils/paths';

export function Footer() {
  return (
    <footer className="footer-shell" id="contact">
      <div className="footer-box">
        {/* Radial dark background */}
        <div className="footer-bg">
          <div className="ray ray-1 footer-ray" />
          <div className="ray ray-2 footer-ray" />
          <div className="ray ray-3 footer-ray" />
          <div className="ray ray-4 footer-ray" />
          <div className="ray ray-5 footer-ray" />
        </div>

        {/* Noise texture */}
        <div className="footer-noise" />

        {/* Corner masks matching Framer rounded frame */}
        <div
          className="footer-corner footer-corner-tl"
          style={{
            WebkitMask:
              `url("${withBase('/assets/jptbxVDKOL3y2K3dyTNK9na73uA.svg')}") alpha no-repeat center / cover`,
            mask: `url("${withBase('/assets/jptbxVDKOL3y2K3dyTNK9na73uA.svg')}") alpha no-repeat center / cover`,
          }}
        />
        <div
          className="footer-corner footer-corner-tr"
          style={{
            WebkitMask:
              `url("${withBase('/assets/Cy4Y373j3W6Y5YXe0SRDbsV760.svg')}") alpha no-repeat center / cover`,
            mask: `url("${withBase('/assets/Cy4Y373j3W6Y5YXe0SRDbsV760.svg')}") alpha no-repeat center / cover`,
          }}
        />
        <div
          className="footer-corner footer-corner-br"
          style={{
            WebkitMask:
              `url("${withBase('/assets/nnOxF9f7GUGR4LMHU2YTvSRLsI.svg')}") alpha no-repeat center / cover`,
            mask: `url("${withBase('/assets/nnOxF9f7GUGR4LMHU2YTvSRLsI.svg')}") alpha no-repeat center / cover`,
          }}
        />
        <div
          className="footer-corner footer-corner-bl"
          style={{
            WebkitMask:
              `url("${withBase('/assets/lPA9qme8lYplEkSYmjwSkHlECQ.svg')}") alpha no-repeat center / cover`,
            mask: `url("${withBase('/assets/lPA9qme8lYplEkSYmjwSkHlECQ.svg')}") alpha no-repeat center / cover`,
          }}
        />

        {/* Content */}
        <div className="footer-container">
          <motion.div
            className="footer-cta"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-tag">
              <div className="section-tag-line-left dark" />
              <h4 className="type-h4-serif" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                {SITE_META.availability}
              </h4>
              <div className="section-tag-line-right dark" />
            </div>

            <div className="footer-headline-group">
              <h1 className="type-h1" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                <span style={{ color: '#ffffff' }}>Let&apos;s </span>Connect
              </h1>
              <h4
                className="type-h4"
                style={{
                  color: '#ffffff',
                  textAlign: 'center',
                  maxWidth: 560,
                  margin: '0 auto',
                }}
              >
                Feel free to contact me if having any questions. I&apos;m available for new projects
                or just for chatting.
              </h4>
            </div>

            <div className="footer-btn-halo">
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-message-btn"
              >
                <span className="type-body" style={{ color: '#ffffff' }}>
                  <strong>Message me</strong>
                </span>
                <span className="footer-msg-icon-wrap">
                  <svg
                    viewBox="0 0 256 256"
                    width="20"
                    height="20"
                    fill="#ffffff"
                    className="footer-msg-icon primary"
                  >
                    <path d="M181.66,106.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0L112,123.31,85.66,149.66a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0L144,132.69l26.34-26.35A8,8,0,0,1,181.66,106.34ZM232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.52a8,8,0,0,1,6.54.67A88,88,0,0,0,216,128Z" />
                  </svg>
                  <svg
                    viewBox="0 0 256 256"
                    width="20"
                    height="20"
                    fill="#ffffff"
                    className="footer-msg-icon secondary"
                  >
                    <path d="M181.66,106.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0L112,123.31,85.66,149.66a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0L144,132.69l26.34-26.35A8,8,0,0,1,181.66,106.34ZM232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.52a8,8,0,0,1,6.54.67A88,88,0,0,0,216,128Z" />
                  </svg>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
