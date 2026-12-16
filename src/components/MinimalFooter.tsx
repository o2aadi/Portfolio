import { SITE_META } from '../data/portfolio';

export function MinimalFooter() {
  return (
    <footer className="minimal-footer" id="contact">
      <span>© {new Date().getFullYear()} {SITE_META.brandName}</span>
      <div className="minimal-footer-links">
        <a href={SITE_META.linkedinUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={SITE_META.whatsappUrl} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    </footer>
  );
}
