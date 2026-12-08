import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Backpack, Check, Sparkles } from 'lucide-react';
import { toolkitCategories, toolkitItems } from '../data/toolkitData';
import './ToolkitSection.css';

function GameObject3D({ shape, color, trimColor, shortCode }) {
  return (
    <svg viewBox="0 0 96 96" className="loot-svg" aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="48" cy="84" rx="26" ry="7" fill="#141B2D" fillOpacity="0.2" />

      {shape === 'cube' && (
        <g>
          <polygon points="48,14 78,30 48,46 18,30" fill={color} stroke="#141B2D" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="18,30 48,46 48,78 18,62" fill={color} fillOpacity="0.88" stroke="#141B2D" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="78,30 48,46 48,78 78,62" fill={trimColor} fillOpacity="0.82" stroke="#141B2D" strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      )}

      {shape === 'gem' && (
        <g>
          <polygon points="48,10 74,34 48,78 22,34" fill={color} stroke="#141B2D" strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="48,10 74,34 48,42" fill={trimColor} fillOpacity="0.7" stroke="#141B2D" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="48,42 74,34 48,78" fill="#141B2D" fillOpacity="0.16" />
        </g>
      )}

      {shape === 'orb' && (
        <g>
          <circle cx="48" cy="44" r="28" fill={color} stroke="#141B2D" strokeWidth="3.5" />
          <ellipse cx="48" cy="44" rx="34" ry="11" transform="rotate(-18 48 44)" fill="none" stroke={trimColor} strokeWidth="4" />
          <circle cx="38" cy="34" r="6" fill="#FFF8E7" fillOpacity="0.75" />
        </g>
      )}

      {shape === 'potion' && (
        <g>
          <rect x="40" y="14" width="16" height="10" rx="3" fill={trimColor} stroke="#141B2D" strokeWidth="3" />
          <path
            d="M41 24H55L70 52C73 59 68 74 58 74H38C28 74 23 59 26 52L41 24Z"
            fill={color}
            stroke="#141B2D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="54" r="4" fill="#FFF8E7" fillOpacity="0.8" />
        </g>
      )}

      {shape === 'shield' && (
        <g>
          <path
            d="M48 12L74 22V46C74 62 60 74 48 79C36 74 22 62 22 46V22L48 12Z"
            fill={color}
            stroke="#141B2D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M48 20L65 27V45C65 56 56 65 48 69"
            fill="none"
            stroke={trimColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {shape === 'cartridge' && (
        <g>
          <rect x="22" y="16" width="52" height="60" rx="8" fill={color} stroke="#141B2D" strokeWidth="3.5" />
          <rect x="30" y="24" width="36" height="26" rx="4" fill={trimColor} stroke="#141B2D" strokeWidth="2.5" />
          <rect x="30" y="58" width="36" height="12" rx="3" fill="#141B2D" fillOpacity="0.2" />
        </g>
      )}

      {/* Center Code Badge */}
      <rect x="30" y="37" width="36" height="20" rx="6" fill="#141B2D" />
      <text
        x="48"
        y="51"
        textAnchor="middle"
        fill="#FFF8E7"
        fontSize="11"
        fontWeight="bold"
        fontFamily="'Press Start 2P', monospace"
      >
        {shortCode}
      </text>
    </svg>
  );
}

export default function ToolkitSection({ collectedIds, onToggleCollect }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [justCollectedId, setJustCollectedId] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? toolkitItems
      : toolkitItems.filter((item) => item.category === activeCategory);

  const handleCollectClick = (id) => {
    const wasCollected = collectedIds.includes(id);
    onToggleCollect(id);
    if (!wasCollected) {
      setJustCollectedId(id);
      setTimeout(() => {
        setJustCollectedId((curr) => (curr === id ? null : curr));
      }, 900);
    }
  };

  return (
    <section id="toolkit" className="section toolkit-section pixel-grid-bg">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="pixel-tag">
            <Backpack size={14} />
            <span>INVENTORY &amp; LOOT</span>
          </span>
          <h2 className="section-title">Our Toolkit</h2>
          <p className="section-subtitle">
            Languages, frameworks, and dev tools we wield on every mission. Click on{' '}
            <strong>COLLECT</strong> to collect loot into your inventory!
          </p>
          <div className="toolkit-loot-hud">
            <Sparkles size={15} />
            <span>
              {collectedIds.length} / {toolkitItems.length} LOOT COLLECTED
            </span>
          </div>
        </motion.div>

        {/* Category Filter */}
        <div className="toolkit-filters" role="tablist" aria-label="Toolkit categories">
          {toolkitCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`toolkit-filter-btn ${activeCategory === cat ? 'toolkit-filter-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Collectible 3D Objects Grid */}
        <div className="toolkit-grid">
          {visibleItems.map((item, idx) => {
            const isCollected = collectedIds.includes(item.id);
            return (
              <motion.div
                key={item.id}
                className={`loot-card ${isCollected ? 'loot-card--collected' : ''}`}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <AnimatePresence>
                  {justCollectedId === item.id && (
                    <motion.span
                      className="loot-pop-toast"
                      initial={{ opacity: 0, y: 6, scale: 0.8 }}
                      animate={{ opacity: 1, y: -14, scale: 1 }}
                      exit={{ opacity: 0, y: -26 }}
                      transition={{ duration: 0.45 }}
                    >
                      +1 LOOT!
                    </motion.span>
                  )}
                </AnimatePresence>

                <div className="loot-card__top">
                  <span className="loot-rarity">{item.rarity}</span>
                  <button
                    type="button"
                    className={`loot-status ${isCollected ? 'loot-status--on' : ''}`}
                    onClick={() => handleCollectClick(item.id)}
                    aria-pressed={isCollected}
                    aria-label={isCollected ? `Collected ${item.name}` : `Collect ${item.name}`}
                  >
                    {isCollected ? (
                      <>
                        <Check size={12} strokeWidth={3} />
                        COLLECTED
                      </>
                    ) : (
                      <>
                        <Sparkles size={12} />
                        COLLECT
                      </>
                    )}
                  </button>
                </div>

                <motion.div
                  className="loot-object-stage"
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3 + (idx % 3) * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <GameObject3D
                    shape={item.shape}
                    color={item.color}
                    trimColor={item.trimColor}
                    shortCode={item.shortCode}
                  />
                </motion.div>

                <h3 className="loot-name">{item.name}</h3>
                <span className="loot-category">{item.category}</span>
                <p className="loot-desc">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
