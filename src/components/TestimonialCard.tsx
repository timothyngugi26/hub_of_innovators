import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TestimonialProps {
  content: string;
  name: string;
  role: string;
  school: string;
  index: number;
}

const TestimonialCard: React.FC<TestimonialProps> = ({ content, name, role, school, index }) => {
  const [displayedContent, setDisplayedContent] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < content.length) {
      const timer = setTimeout(() => {
        setDisplayedContent(prev => prev + content[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 30);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, content]);

  return (
    <motion.div
      className="testimonial-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -5 }}
    >
      <div className="testimonial-content">
        "{displayedContent}"
        {currentIndex < content.length && (
          <span style={{ 
            marginLeft: '2px',
            animation: 'blink-caret 0.75s step-end infinite',
            borderRight: '2px solid var(--primary-color)'
          }}></span>
        )}
      </div>
      <div className="testimonial-author">
        <strong>{name}</strong>
        <span>{role}</span>
        <span className="school">{school}</span>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
