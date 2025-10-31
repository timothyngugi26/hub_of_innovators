import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🚀</span>
              HomeHub
            </div>
            <p className="footer-description">
              Building the next generation of innovators through hands-on technology education.
            </p>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn">LinkedIn</a>
              <a href="#" aria-label="Twitter">Twitter</a>
              <a href="#" aria-label="YouTube">YouTube</a>
              <a href="#" aria-label="GitHub">GitHub</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/curriculum">Curriculum</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Programs</h3>
            <ul className="footer-links">
              <li><a href="#">Software Engineering</a></li>
              <li><a href="#">Robotics</a></li>
              <li><a href="#">AI & Machine Learning</a></li>
              <li><a href="#">IT Systems</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Contact</h3>
            <div className="contact-info">
              <p>📧 timothyngugi26@gmail.com</p>
              <p>📱 +254 701408764</p>
              <p>📍 Infinity, Tech City</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 HomeHub. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;