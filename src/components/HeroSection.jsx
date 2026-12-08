import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Users, Compass, Sparkles, Coins } from 'lucide-react';
import { CharacterAvatar, FloatingIsland } from './PixelArtwork';
import { teamMembers } from '../data/teamData';
import './HeroSection.css';

export default function HeroSection() {
  const heroRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 18 });

  const layerBackX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const layerBackY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const layerMidX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const layerMidY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const layerFrontX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const layerFrontY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section id="hero" ref={heroRef} className="hero-world" onMouseMove={handleMouseMove}>
      {/* Sky Sun & Retro Clouds */}
      <motion.div className="hero-sky-decor" style={{ x: layerBackX, y: layerBackY }}>
        <div className="hero-sun" aria-hidden="true" />
        <div className="pixel-cloud pixel-cloud--1" aria-hidden="true" />
        <div className="pixel-cloud pixel-cloud--2" aria-hidden="true" />
        <div className="pixel-cloud pixel-cloud--3" aria-hidden="true" />
      </motion.div>

      {/* Floating Islands & Game Collectibles */}
      <motion.div className="hero-islands" style={{ x: layerMidX, y: layerMidY }}>
        <motion.div
          className="island-slot island-slot--left"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FloatingIsland width={175} variant="green" />
        </motion.div>

        <motion.div
          className="island-slot island-slot--right"
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <FloatingIsland width={155} variant="orange" />
        </motion.div>

        {/* Floating Pixel Coin & Question Block */}
        <motion.div
          className="hero-game-obj hero-game-obj--block"
          animate={{ y: [0, -10, 0], rotate: [0, -3, 3, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          ?
        </motion.div>

        <motion.div
          className="hero-game-obj hero-game-obj--coin"
          animate={{ y: [0, -12, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          aria-hidden="true"
        >
          <Coins size={20} strokeWidth={2.5} />
        </motion.div>
      </motion.div>

      {/* Center Hero Content */}
      <div className="container hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Sparkles size={14} />
          <span>WORLD 1-1 // PLAYER SQUAD READY</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.1 }}
        >
          TEAM MENTALISTS
        </motion.h1>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Different Minds. One Mission. Endless Possibilities.
        </motion.p>

        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a href="#team" className="btn-arcade btn-arcade--orange">
            <Users size={20} />
            <span>Meet Our Team</span>
          </a>
          <a href="#projects" className="btn-arcade btn-arcade--cream">
            <Compass size={20} />
            <span>Explore Projects</span>
          </a>
        </motion.div>
      </div>

      {/* Foreground 3D Pixel Landscape + Animated Squad */}
      <div className="hero-landscape">
        <div className="hill hill--back" aria-hidden="true" />
        <div className="hill hill--mid" aria-hidden="true" />
        <div className="ground-tier" aria-hidden="true" />

        {/* Pixel Trees on Landscape */}
        <div className="pixel-tree pixel-tree--1" aria-hidden="true">
          <div className="pixel-tree__crown" />
          <div className="pixel-tree__trunk" />
        </div>
        <div className="pixel-tree pixel-tree--2" aria-hidden="true">
          <div className="pixel-tree__crown" />
          <div className="pixel-tree__trunk" />
        </div>

        {/* 4 Animated Squad Avatars */}
        <motion.div className="hero-squad container" style={{ x: layerFrontX, y: layerFrontY }}>
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              className="hero-avatar-pod"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: idx * 0.35,
              }}
              whileHover={{ scale: 1.12, y: -14 }}
            >
              <span className="hero-avatar-pod__tag">
                <span className="hero-avatar-pod__name">{member.name}</span>
                <span className="hero-avatar-pod__role">{member.role}</span>
              </span>
              <CharacterAvatar variant={member.avatarVariant} size={92} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
