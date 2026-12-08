import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { meetOurTeamMembers } from '../data/teamData';
import { CharacterAvatar } from './PixelArtwork';
import './TeamSection.css';

export default function TeamSection() {
  return (
    <section id="team" className="section team-section pixel-grid-bg">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="pixel-tag">
            <Shield size={14} />
            <span>PLAYER SELECT</span>
          </span>
          <h2 className="section-title">Meet Our Team</h2>
        </motion.div>

        <div className="team-grid">
          {meetOurTeamMembers.map((member, idx) => (
            <motion.article
              key={member.id}
              className="character-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -8, rotate: idx % 2 === 0 ? -0.6 : 0.6 }}
            >
              {/* Top Character Stage */}
              <div
                className="character-stage"
                style={{ backgroundColor: member.cardBg }}
              >
                <motion.div
                  className="character-avatar-wrap"
                  whileHover={{ scale: 1.08, y: -4 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                >
                  <div className="character-pedestal" />
                  <CharacterAvatar variant={member.avatarVariant} size={116} />
                </motion.div>
              </div>

              {/* Card Body — Name & Role Only */}
              <div className="character-body">
                <h3 className="character-name">{member.name}</h3>
                <p className="character-role" style={{ color: member.accentColor }}>
                  {member.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
