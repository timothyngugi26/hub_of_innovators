import React from 'react';
import { motion } from 'framer-motion';
import CurriculumVisualization from '../components/CurriculumVisualization';
import './Curriculum.css';

const Curriculum: React.FC = () => {
  return (
    <div className="curriculum-page">
      {/* Hero Section */}
      <section className="curriculum-hero">
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>6-Month Innovation Journey</h1>
            <p className="hero-subtitle">
              Transform from technology consumer to creator through our hands-on, 
              project-based curriculum that blends technical skills with creative mindset.
            </p>
            <motion.div 
              className="hero-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="stat">
                <span className="stat-number">12</span>
                <span className="stat-label">Weeks</span>
              </div>
              <div className="stat">
                <span className="stat-number">3</span>
                <span className="stat-label">Phases</span>
              </div>
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number">∞</span>
                <span className="stat-label">Creativity</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Curriculum Visualization */}
      <section className="curriculum-main">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <CurriculumVisualization />
          </motion.div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="success-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>🎯 Success Metrics</h2>
            <div className="success-grid">
              <div className="success-item">
                <div className="success-icon">💡</div>
                <h4>Creator Identity</h4>
                <p>Articulate identity as creator, not just consumer</p>
              </div>
              <div className="success-item">
                <div className="success-icon">🔍</div>
                <h4>Problem Solving</h4>
                <p>Identify real-world problems and propose tech solutions</p>
              </div>
              <div className="success-item">
                <div className="success-icon">💻</div>
                <h4>Technical Skills</h4>
                <p>Build applications using programming fundamentals</p>
              </div>
              <div className="success-item">
                <div className="success-icon">🧠</div>
                <h4>AI Literacy</h4>
                <p>Create and validate simple machine learning models</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final Quote */}
      <section className="quote-section">
        <div className="container">
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            "We are not teaching programming. We are unleashing creators who happen to use code as their medium."
          </motion.blockquote>
        </div>
      </section>
    </div>
  );
};

export default Curriculum;
