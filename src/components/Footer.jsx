import { motion } from 'framer-motion';
import { ArrowUp, Gamepad2, Heart, Sparkles } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="game-footer">
      {/* Pixel Starry Top Border */}
      <div className="footer-stars" aria-hidden="true">
        <span className="star star--1" />
        <span className="star star--2" />
        <span className="star star--3" />
        <span className="star star--4" />
        <span className="star star--5" />
      </div>

      <div className="container footer-inner">
        <motion.div
          className="footer-banner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <span className="footer-pill">
            <Sparkles size={14} />
            <span>STAGE CLEAR!</span>
          </span>
          <h2 className="footer-title">THANKS FOR EXPLORING!</h2>
          <p className="footer-subtitle">
            Built with curiosity, late-night pixels, and co-op energy by{' '}
            <strong>TEAM MENTALISTS</strong>.
          </p>
        </motion.div>

        <div className="footer-bar">
          <div className="footer-brand">
            <span className="footer-brand__icon">
              <Gamepad2 size={18} />
            </span>
            <span>TEAM MENTALISTS © {new Date().getFullYear()}</span>
          </div>

          <div className="footer-links">
            <a href="#team">Team</a>
            <a href="#projects">Levels</a>
            <a href="#toolkit">Toolkit</a>
            <a href="#next-quest">Next Quest</a>
          </div>

          <button
            type="button"
            className="btn-arcade btn-arcade--green footer-warp-btn"
            onClick={scrollToTop}
          >
            <ArrowUp size={17} />
            <span>Warp to Top</span>
          </button>
        </div>

        <p className="footer-credit">
          Crafted with <Heart size={14} className="heart-icon" /> using React, Vite, CSS &amp;
          Framer Motion
        </p>
      </div>
    </footer>
  );
}
