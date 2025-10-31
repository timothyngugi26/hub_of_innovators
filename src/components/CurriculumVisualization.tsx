import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { curriculumData, CurriculumPhase } from '../data/curriculumData';
import './CurriculumVisualization.css';

const CurriculumVisualization: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<string>('phase1');
  const [expandedWeek, setExpandedWeek] = useState<number | null>(null);

  const currentPhase = curriculumData.find(phase => phase.id === selectedPhase);

  return (
    <div className="curriculum-visualization">
      {/* Phase Selection */}
      <div className="phase-selector">
        {curriculumData.map((phase) => (
          <motion.button
            key={phase.id}
            className={`phase-btn ${selectedPhase === phase.id ? 'active' : ''}`}
            onClick={() => {
              setSelectedPhase(phase.id);
              setExpandedWeek(null);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ 
              backgroundColor: selectedPhase === phase.id ? phase.color : 'var(--surface)',
              borderColor: phase.color
            }}
          >
            <span className="phase-icon">{phase.icon}</span>
            {phase.title.split(':')[0]}
          </motion.button>
        ))}
      </div>

      {/* Phase Header */}
      <motion.div 
        className="phase-header"
        key={selectedPhase}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2>{currentPhase?.title}</h2>
        <p>{currentPhase?.description}</p>
        <div className="phase-duration">{currentPhase?.duration}</div>
      </motion.div>

      {/* Timeline Visualization */}
      <div className="timeline">
        {currentPhase?.weeks.map((week, index) => (
          <motion.div
            key={week.week}
            className="timeline-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="timeline-marker" style={{ backgroundColor: currentPhase.color }}>
              <span>Week {week.week}</span>
            </div>
            
            <div className="timeline-content">
              <div 
                className="week-header"
                onClick={() => setExpandedWeek(expandedWeek === week.week ? null : week.week)}
              >
                <div className="week-title">
                  <h3>{week.title}</h3>
                  <span className="focus-badge">{week.focus}</span>
                </div>
                <motion.span 
                  className="expand-icon"
                  animate={{ rotate: expandedWeek === week.week ? 180 : 0 }}
                >
                  ▼
                </motion.span>
              </div>

              <AnimatePresence>
                {expandedWeek === week.week && (
                  <motion.div
                    className="week-details"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="detail-grid">
                      <div className="detail-section">
                        <h4>📚 Topics Covered</h4>
                        <ul className="topics-list">
                          {week.topics.map((topic, topicIndex) => (
                            <li key={topicIndex}>{topic}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="detail-section">
                        <h4>🚀 Projects</h4>
                        <ul className="projects-list">
                          {week.projects.map((project, projectIndex) => (
                            <li key={projectIndex}>{project}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="detail-section">
                        <h4>🛠 Technologies</h4>
                        <div className="tech-tags">
                          {week.technologies.map((tech, techIndex) => (
                            <span key={techIndex} className="tech-tag">{tech}</span>
                          ))}
                        </div>
                      </div>

                      <div className="detail-section">
                        <h4>🎯 Mindset Activity</h4>
                        <p className="mindset-activity">{week.mindsetActivity}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tools & Assessment Section */}
      <motion.div 
        className="tools-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h3>🛠 Tools & Assessment</h3>
        <div className="tools-grid">
          <div className="tool-category">
            <h4>Programming Platforms</h4>
            <ul>
              <li>Scratch (beginner block-based)</li>
              <li>MIT App Inventor (mobile app creation)</li>
              <li>Python with Jupyter Notebooks</li>
              <li>Trinket.io (web-based Python)</li>
            </ul>
          </div>
          <div className="tool-category">
            <h4>Machine Learning Tools</h4>
            <ul>
              <li>Google Teachable Machine</li>
              <li>Machine Learning for Kids</li>
              <li>scikit-learn (advanced projects)</li>
            </ul>
          </div>
          <div className="tool-category">
            <h4>Assessment Methods</h4>
            <ul>
              <li>Creator Badges & Portfolios</li>
              <li>Project Demonstrations</li>
              <li>Engineering Logs</li>
              <li>Peer Feedback Sessions</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CurriculumVisualization;