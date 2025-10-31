import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center' }}
      >
        <h1>About HomeHub</h1>
        <p>Building the next generation of innovators</p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{ 
          textAlign: 'center', 
          padding: '4rem 2rem',
          background: '#f8fafc',
          borderRadius: '1rem',
          margin: '2rem 0',
          border: '1px solid #e5e7eb'
        }}
      >
        <h2>👥 Team Page Coming Soon</h2>
        <p>We're creating a showcase of our amazing team and mission.</p>
      </motion.div>
    </div>
  );
};

export default About;
