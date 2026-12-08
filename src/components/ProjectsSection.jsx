import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, ExternalLink, Trophy, Play, CheckCircle2, ImageOff } from 'lucide-react';
import { projectLevels } from '../data/projectsData';
import { ProjectLevelPreview, GithubIcon } from './PixelArtwork';
import './ProjectsSection.css';

function ProjectPreviewMedia({ project }) {
  const [imgError, setImgError] = useState(false);

  if (project.previewImage && !imgError) {
    return (
      <img
        src={project.previewImage}
        alt={`${project.title} dashboard preview`}
        className="level-preview-img"
        onError={() => setImgError(true)}
      />
    );
  }

  if (project.previewImage && imgError) {
    return (
      <div className="level-preview-missing">
        <ImageOff size={28} />
        <span>{project.title} screenshot pending</span>
        <small>Save screenshot as public{project.previewImage}</small>
      </div>
    );
  }

  return <ProjectLevelPreview variant={project.previewVariant} />;
}

export default function ProjectsSection() {
  const [selectedLevel, setSelectedLevel] = useState('ALL');

  const filteredProjects =
    selectedLevel === 'ALL'
      ? projectLevels
      : projectLevels.filter((p) => p.id === selectedLevel);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <span className="pixel-tag">
            <Map size={14} />
            <span>ADVENTURE MAP</span>
          </span>
          <h2 className="section-title">Our Projects</h2>
          <p className="section-subtitle">
            Every build is a playable world we conquered together. Select a project to inspect its
            features, preview, and repository.
          </p>
        </motion.div>

        {/* Project Filter Selector */}
        <div className="level-selector" role="tablist" aria-label="Filter projects">
          <button
            role="tab"
            aria-selected={selectedLevel === 'ALL'}
            className={`level-tab ${selectedLevel === 'ALL' ? 'level-tab--active' : ''}`}
            onClick={() => setSelectedLevel('ALL')}
          >
            ALL PROJECTS
          </button>
          {projectLevels.map((lvl) => (
            <button
              key={lvl.id}
              role="tab"
              aria-selected={selectedLevel === lvl.id}
              className={`level-tab ${selectedLevel === lvl.id ? 'level-tab--active' : ''}`}
              onClick={() => setSelectedLevel(lvl.id)}
            >
              {lvl.levelNumber}
            </button>
          ))}
        </div>

        {/* Project Level Cards */}
        <div className="levels-grid">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              className="level-card"
              layout
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
            >
              {/* Retro Monitor / Screenshot Frame */}
              <div className="level-screen-wrap" style={{ backgroundColor: project.skyColor }}>
                <div className="level-hud-bar">
                  <span
                    className="level-badge"
                    style={{ backgroundColor: project.accentColor }}
                  >
                    {project.levelNumber}
                  </span>
                  <span className="level-xp">
                    <Trophy size={12} />
                    {project.xpReward}
                  </span>
                </div>

                <div className="level-screen-frame">
                  <ProjectPreviewMedia project={project} />
                </div>
              </div>

              {/* Project Details */}
              <div className="level-body">
                <div className="level-title-row">
                  <h3 className="level-title">{project.title}</h3>
                  <span className="level-mode">{project.difficulty}</span>
                </div>

                <p className="level-desc">{project.description}</p>

                {project.keyFeatures && (
                  <div className="level-features-wrap">
                    <span className="level-features-label">KEY FEATURES</span>
                    <ul className="level-features-list">
                      {project.keyFeatures.map((feature) => (
                        <li key={feature} className="level-feature-item">
                          <CheckCircle2 size={14} className="level-feature-icon" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="level-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-arcade btn-arcade--cream level-btn"
                  >
                    <GithubIcon size={16} />
                    <span>GitHub</span>
                    <ExternalLink size={14} />
                  </a>

                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-arcade btn-arcade--orange level-btn"
                    >
                      <Play size={16} fill="currentColor" />
                      <span>Play Project</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
