import React from 'react';
import { motion } from 'framer-motion';
import RegisterForm from '../components/RegisterForm';
import './Register.css';

const Register: React.FC = () => {
  const benefits = [
    {
      icon: '🎮',
      title: 'Learn Through Games & Fun',
      description: 'Build actual games and apps while learning - no boring lectures!'
    },
    {
      icon: '👥',
      title: 'Make Tech Friends',
      description: 'Join a cool community of kids who love creating amazing things'
    },
    {
      icon: '🏆',
      title: 'Earn Creator Badges',
      description: 'Collect awesome badges as you complete each level of your journey'
    },
    {
      icon: '🎁',
      title: 'Showcase Your Creations',
      description: 'Build a portfolio of projects to show friends and family'
    }
  ];

  return (
    <div className="register-page">
      {/* Hero Section */}
      <section className="register-hero">
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Ready for a Tech Adventure? 🚀</h1>
            <p className="hero-subtitle">
              For awesome kids 10-15 who want to create games, build robots, and make cool tech stuff!<br/>
              No experience needed - just bring your creativity! ✨
            </p>
          </motion.div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section className="register-main">
        <div className="container">
          <div className="register-content">
            {/* Benefits Sidebar */}
            <motion.div 
              className="benefits-sidebar"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2>Why You'll Love HomeHub! 😎</h2>
              <div className="benefits-list">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="benefit-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="benefit-icon">{benefit.icon}</div>
                    <div className="benefit-content">
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Program Details */}
              <div className="program-details">
                <h3>What You Get 🎒</h3>
                <ul>
                  <li>✅ 12 weeks of awesome tech projects</li>
                  <li>✅ 2 fun sessions each week</li>
                  <li>✅ Small groups (max 15 kids)</li>
                  <li>✅ All computers & equipment provided</li>
                  <li>✅ Cool certificate when you finish</li>
                  <li>✅ Take home your creations</li>
                </ul>
              </div>
            </motion.div>

            {/* Registration Form */}
            <div className="form-container">
              <RegisterForm />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="register-cta">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="cta-content"
          >
            <h2>Questions? We're Here to Help! 🤗</h2>
            <p>Parents: Contact us anytime - we love chatting about our young creators!</p>
            <div className="cta-contacts">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>hello@homehub.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💬</span>
                <span>Text "HOMEHUB" to learn more</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Register;