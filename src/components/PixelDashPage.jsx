import { motion } from 'framer-motion';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import PixelDashGame from './PixelDashGame';
import './PixelDashPage.css';

export default function PixelDashPage({ onNavigate }) {
  const handleBack = (e) => {
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <div className="game-page pixel-grid-bg">
      <header className="game-page-header container">
        <a
          href="/"
          onClick={handleBack}
          className="btn-arcade btn-arcade--cream game-back-btn"
        >
          <ArrowLeft size={18} />
          <span>Back to Portfolio</span>
        </a>

        <div className="game-brand-badge">
          <Gamepad2 size={18} />
          <span>TEAM MENTALISTS // PIXEL DASH</span>
        </div>
      </header>

      <main className="container game-page-main">
        <motion.div
          className="game-page-intro"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <h1 className="game-page-title">PIXEL DASH</h1>
          <p className="game-page-sub">
            Dodge pixel obstacles, collect gold coins, and set a new squad high score!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
        >
          <PixelDashGame />
        </motion.div>
      </main>
    </div>
  );
}
