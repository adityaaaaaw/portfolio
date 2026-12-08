import { motion } from 'framer-motion';
import { Gamepad2, Play, Coins, Trophy } from 'lucide-react';
import './GamePreviewSection.css';

export default function GamePreviewSection({ onPlayGame }) {
  return (
    <section id="arcade" className="section game-preview-section">
      <div className="container">
        <motion.div
          className="arcade-promo-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          {/* Mini Pixel Runner Art Preview */}
          <div className="arcade-promo-art" aria-hidden="true">
            <svg viewBox="0 0 320 190" className="arcade-promo-svg">
              <rect width="320" height="190" fill="#6EC6FF" />
              <circle cx="270" cy="42" r="20" fill="#FFD166" stroke="#141B2D" strokeWidth="3" />
              <rect x="26" y="28" width="64" height="20" rx="10" fill="#FFF8E7" stroke="#141B2D" strokeWidth="3" />
              <rect y="144" width="320" height="46" fill="#A47148" />
              <rect y="136" width="320" height="14" fill="#8CE08A" stroke="#141B2D" strokeWidth="3" />
              {/* Pixel Runner */}
              <rect x="54" y="92" width="30" height="20" rx="5" fill="#FF7B38" stroke="#141B2D" strokeWidth="3" />
              <rect x="56" y="110" width="26" height="18" rx="4" fill="#3B9AE1" stroke="#141B2D" strokeWidth="3" />
              <rect x="70" y="98" width="10" height="6" fill="#FFF8E7" />
              {/* Gold Coin */}
              <circle cx="164" cy="84" r="12" fill="#FFD166" stroke="#141B2D" strokeWidth="3" />
              {/* Obstacle */}
              <polygon points="218,136 236,102 254,136" fill="#FF5E7E" stroke="#141B2D" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="arcade-promo-body">
            <span className="pixel-tag">
              <Gamepad2 size={14} />
              <span>BONUS MINI-GAME</span>
            </span>
            <h2 className="arcade-promo-title">PIXEL DASH</h2>
            <p className="arcade-promo-desc">
              Take a break and test your reflexes in our retro 2D endless runner! Jump over
              obstacles, grab gold coins, and set a new high score.
            </p>

            <div className="arcade-promo-badges">
              <span>
                <Coins size={15} /> +10 Gold Coins
              </span>
              <span>
                <Trophy size={15} /> Local Best Score
              </span>
            </div>

            <a
              href="/game"
              onClick={(e) => {
                e.preventDefault();
                onPlayGame('/game');
              }}
              className="btn-arcade btn-arcade--orange"
            >
              <Play size={18} fill="currentColor" />
              <span>Play Game</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
