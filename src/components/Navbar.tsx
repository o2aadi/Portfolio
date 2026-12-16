import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SITE_META } from '../data/portfolio';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const isResume = location.pathname === '/resume';

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const scrollToWork = () => {
    setOpen(false);
    if (!isHome) {
      navigate('/#work');
      return;
    }
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isHome || isResume) {
    return null;
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -48 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.8, ease: [0.44, 0, 0.56, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
      className="nav-outer"
    >
      <nav className="nav-inner" style={{ pointerEvents: 'auto' }}>
        <Link
          to="/"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="nav-wordmark"
        >
          <strong>{SITE_META.brandName}</strong>
        </Link>

        <div ref={menuRef} className="nav-menu-wrap">
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="nav-menu-btn"
          >
            <motion.span
              className="nav-line"
              animate={
                open
                  ? { top: '50%', y: '-50%', rotate: 45 }
                  : { top: '38.6364%', y: '-50%', rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 500, damping: 40 }}
            />
            <motion.span
              className="nav-line"
              animate={
                open
                  ? { top: '50%', y: '-50%', rotate: -45 }
                  : { top: '59.0909%', y: '-50%', rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 500, damping: 40 }}
            />
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-label="Site navigation"
                initial={{ opacity: 0, scale: 0.96, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -6 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="nav-drawer"
              >
                <motion.button
                  type="button"
                  className="nav-drawer-link type-h4"
                  initial={{ opacity: 0, x: -35 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 30, delay: 0.08 }}
                  onClick={scrollToWork}
                >
                  Work
                </motion.button>
                <motion.button
                  type="button"
                  className="nav-drawer-link type-h4"
                  initial={{ opacity: 0, x: -35 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 30, delay: 0.12 }}
                  onClick={() => {
                    setOpen(false);
                    navigate('/resume');
                  }}
                >
                  Resume
                </motion.button>
                <motion.a
                  href={SITE_META.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-drawer-link type-h4"
                  initial={{ opacity: 0, x: -35 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 30, delay: 0.16 }}
                  onClick={() => setOpen(false)}
                >
                  Text Me
                </motion.a>
                <motion.a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="nav-drawer-linkedin"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 30, delay: 0.24 }}
                  onClick={() => setOpen(false)}
                >
                  <svg viewBox="0 0 256 256" width="22" height="22" fill="currentColor">
                    <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
                  </svg>
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </motion.header>
  );
}
