import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Flag, CheckCircle2, Flame, Sparkles } from 'lucide-react';
import { nextQuests } from '../data/questsData';
import './NextQuestSection.css';

export default function NextQuestSection() {
  const [selectedQuestId, setSelectedQuestId] = useState(nextQuests[0].id);
  const [boosts, setBoosts] = useState({});

  const activeQuest = nextQuests.find((q) => q.id === selectedQuestId) || nextQuests[0];
  const currentProgress = Math.min(100, activeQuest.progress + (boosts[activeQuest.id] || 0) * 5);

  const handleBoost = (questId) => {
    setBoosts((prev) => ({
      ...prev,
      [questId]: Math.min(20, (prev[questId] || 0) + 1),
    }));
  };

  return (
    <section id="next-quest" className="section quest-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="pixel-tag">
            <Compass size={14} />
            <span>ROADMAP &amp; FUTURE GOALS</span>
          </span>
          <h2 className="section-title">Our Next Quest</h2>
          <p className="section-subtitle">
            The adventure never stops. Explore our upcoming missions, open-source drops, and
            creative experiments on the horizon.
          </p>
        </motion.div>

        <div className="quest-board">
          {/* Quest Selector List */}
          <div className="quest-list" role="tablist" aria-label="Upcoming quests">
            {nextQuests.map((quest) => {
              const isSelected = quest.id === activeQuest.id;
              return (
                <button
                  key={quest.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`quest-node ${isSelected ? 'quest-node--active' : ''}`}
                  onClick={() => setSelectedQuestId(quest.id)}
                >
                  <div className="quest-node__head">
                    <span
                      className="quest-chapter"
                      style={{ backgroundColor: quest.color }}
                    >
                      {quest.chapter}
                    </span>
                    <span className="quest-eta">{quest.eta}</span>
                  </div>
                  <h3 className="quest-node__title">{quest.title}</h3>
                  <span className="quest-node__status">{quest.status}</span>
                </button>
              );
            })}
          </div>

          {/* Active Quest Details Scroll */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeQuest.id}
              className="quest-detail-card"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.24 }}
            >
              <div className="quest-detail__top">
                <span
                  className="quest-detail__badge"
                  style={{ backgroundColor: activeQuest.color }}
                >
                  {activeQuest.chapter} • {activeQuest.status}
                </span>
                <span className="quest-reward">
                  <Flag size={14} />
                  Reward: {activeQuest.reward}
                </span>
              </div>

              <h3 className="quest-detail__title">{activeQuest.title}</h3>
              <p className="quest-detail__summary">{activeQuest.summary}</p>

              {/* Progress Bar */}
              <div className="quest-progress-wrap">
                <div className="quest-progress-label">
                  <span>Quest Completion</span>
                  <span className="quest-progress-pct">{currentProgress}%</span>
                </div>
                <div className="quest-progress-track">
                  <motion.div
                    className="quest-progress-fill"
                    style={{ backgroundColor: activeQuest.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${currentProgress}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  />
                </div>
              </div>

              {/* Milestones */}
              <div className="quest-milestones">
                <h4>Mission Checkpoints</h4>
                <ul>
                  {activeQuest.milestones.map((m) => (
                    <li key={m}>
                      <CheckCircle2 size={18} className="milestone-icon" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Cheer/Boost */}
              <div className="quest-footer-row">
                <button
                  type="button"
                  className="btn-arcade btn-arcade--orange"
                  onClick={() => handleBoost(activeQuest.id)}
                >
                  <Flame size={18} />
                  <span>Boost This Quest (+5%)</span>
                </button>
                <span className="quest-boost-note">
                  <Sparkles size={14} />
                  {boosts[activeQuest.id]
                    ? `Boosted ${boosts[activeQuest.id]}x by you!`
                    : 'Click to cheer us on!'}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
