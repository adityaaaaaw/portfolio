import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Menu, X, Sparkles } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { label: 'Team', href: '#team' },
  { label: 'Levels', href: '#projects' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Next Quest', href: '#next-quest' },
];

export default function Navbar({ collectedCount = 0, onPlayGame }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePlayGameClick = (e) => {
    if (onPlayGame) {
      e.preventDefault();
      setMobileOpen(false);
      onPlayGame('/game');
    }
  };

  return (
    <header className={`hud-nav-wrap ${scrolled ? 'hud-nav-wrap--scrolled' : ''}`}>
      <motion.nav
        className="hud-nav container"
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        aria-label="Primary Navigation"
      >
        <a href="#hero" className="hud-brand">
          <span className="hud-brand__icon">
            <Gamepad2 size={20} strokeWidth={2.5} />
          </span>
          <span className="hud-brand__text">MENTALISTS</span>
        </a>

        <ul className="hud-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hud-link">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/game" className="hud-link hud-link--game" onClick={handlePlayGameClick}>
              PLAY GAME
            </a>
          </li>
        </ul>

        <div className="hud-actions">
          <a href="#toolkit" className="hud-xp-pill" title="Collectible tools discovered">
            <Sparkles size={15} />
            <span>{collectedCount}/10 LOOT</span>
          </a>

          <button
            className="hud-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="hud-mobile-drawer container"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hud-mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/game"
              className="hud-mobile-link hud-mobile-link--game"
              onClick={handlePlayGameClick}
            >
              PLAY GAME
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
