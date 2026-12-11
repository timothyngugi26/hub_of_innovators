
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import './Home.css';

const Home: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Emily Chege',
      role: 'Student, Age 16',
      content: 'Transformed how I see technology! Complex concepts finally clicked.',
      school: 'Tetu High'
    },
    {
      id: 2,
      name: 'Mr. Lawrence',
      role: 'ART Teacher',
      content: 'Perfectly bridges theory and real-world application.',
      school: 'MGA'
    },
    {
      id: 3,
      name: 'Alex Mwaniki',
      role: 'Student, Age 14',
      content: 'Built my first AI model - HomeHub made it fun and easy!',
      school: 'Makini School'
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

      {/* AI & Machine Learning Learning Pathway */}
      <motion.section
        className="section ai-learning-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <div className="ai-learning-card">

            <div className="ai-learning-copy">
              <span className="ai-learning-eyebrow">
                HOMEHUB LEARNING PATHWAY
              </span>

              <h2>
                Explore the World of AI & Machine Learning
              </h2>

              <p className="ai-learning-intro">
                Discover how intelligent machines learn, how AI powers
                modern technology, and how you can use these tools to
                solve real-world problems.
              </p>

              <p>
                Begin with the foundations of Python and mathematics,
                then explore Machine Learning, Deep Learning, Large
                Language Models and AI Agents. Learn the ideas behind
                today's intelligent systems and turn your curiosity
                into practical skills.
              </p>

              <div className="ai-learning-topics">
                <span>Python</span>
                <span>Machine Learning</span>
                <span>Deep Learning</span>
                <span>LLMs</span>
                <span>AI Agents</span>
              </div>

              <a
                href="https://aiengineeringfromscratch.com"
                className="btn btn-primary ai-learning-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore the AI course <span aria-hidden="true">↗</span>
              </a>

              <span className="ai-learning-credit">
                External open-source learning resource by Rohit
                Ghumare and contributors.
              </span>
            </div>

            <div className="ai-learning-visual" aria-hidden="true">
              <div className="ai-orbit ai-orbit-one"></div>
              <div className="ai-orbit ai-orbit-two"></div>

              <div className="ai-core">
                <span>AI</span>
                <small>LEARN · BUILD · INNOVATE</small>
              </div>

              <span className="ai-node ai-node-python">Python</span>
              <span className="ai-node ai-node-ml">ML</span>
              <span className="ai-node ai-node-agents">Agents</span>
              <span className="ai-node ai-node-llm">LLMs</span>
            </div>

          </div>
        </div>
      </motion.section>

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

            <p>
              Join our next cohort and become part of the next
              generation of tech innovators.
            </p>

            <motion.div
              className="cta-actions"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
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
