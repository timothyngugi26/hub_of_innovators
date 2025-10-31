import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center' }}
      >
        <h1>Contact Us</h1>
        <p>Get in touch with the HomeHub team</p>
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
        <h2>📞 Contact Form Coming Soon</h2>
        <p>We're building a contact form and integration system.</p>
      </motion.div>
    </div>
  );
};

export default Contact;
