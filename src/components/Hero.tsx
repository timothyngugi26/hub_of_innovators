import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
      </div>
      
      <div className="container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Building <span className="gradient-text">Innovators</span>,
            <br />Not Just Coders.
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            A modern, creative learning hub connecting young innovators to industry-standard 
            technology education through our 6-month hands-on curriculum.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/curriculum" className="btn btn-primary">
              Explore Curriculum
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Register Now
            </Link>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-highlights"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="highlight-grid">
            <div className="highlight-item">
              <div className="highlight-icon">💻</div>
              <span>Software Engineering</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🤖</div>
              <span>Robotics</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🧠</div>
              <span>Artificial Intelligence</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🔧</div>
              <span>IT & Systems</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
