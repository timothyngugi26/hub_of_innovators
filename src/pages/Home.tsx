import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import './Home.css';

const Home: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Emily Chen',
      role: 'Student, Age 16',
      content: 'Transformed how I see technology! Complex concepts finally clicked.',
      school: 'Tech Valley High'
    },
    {
      id: 2,
      name: 'Mr. Rodriguez',
      role: 'STEM Teacher',
      content: 'Perfectly bridges theory and real-world application.',
      school: 'Innovation Academy'
    },
    {
      id: 3,
      name: 'Alex Thompson',
      role: 'Student, Age 14',
      content: 'Built my first AI model - HomeHub made it fun and easy!',
      school: 'Digital Futures School'
    }
  ];

  const programHighlights = [
    {
      icon: '🚀',
      title: 'Creator Mindset',
      description: 'Transform from consumer to creator through hands-on projects'
    },
    {
      icon: '🔍',
      title: 'AI & Machine Learning',
      description: 'Build intelligent models with Google Teachable Machine and Python'
    },
    {
      icon: '💻',
      title: 'Software Engineering',
      description: 'Learn real programming with MIT App Inventor and web development'
    },
    {
      icon: '🎯',
      title: 'Project-Based Learning',
      description: '12-week capstone project showcasing your creative solutions'
    }
  ];

  return (
    <div className="home">
      <Hero />
      
      {/* Program Highlights */}
      <section className="section highlights-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Why Choose HomeHub?
          </motion.h2>
          <motion.div 
            className="highlights-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {programHighlights.map((highlight, index) => (
              <motion.div 
                key={index}
                className="highlight-card"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="highlight-icon">{highlight.icon}</div>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            What Our Community Says
          </motion.h2>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="testimonial-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <div className="testimonial-content">
                  "{testimonial.content}"
                </div>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                  <span className="school">{testimonial.school}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to Start Your Innovation Journey?</h2>
            <p>Join our next cohort and become part of the next generation of tech innovators.</p>
            <motion.div 
              className="cta-actions"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link to="/register" className="btn btn-primary">
                Join Our Next Cohort
              </Link>
              <Link to="/curriculum" className="btn btn-secondary">
                Explore Full Curriculum
              </Link>
              <Link to="/start learning" className="btn btn-secondary">
                start learning
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
