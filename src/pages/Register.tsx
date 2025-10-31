import React from 'react';
import { motion } from 'framer-motion';

const Register: React.FC = () => {
  return (
    <div style={{ 
      padding: '2rem', 
      minHeight: '80vh',
      background: 'var(--background)'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}
      >
        <h1 style={{ 
          fontSize: '3rem', 
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Join HomeHub! 🚀
        </h1>
        <p style={{ 
          fontSize: '1.25rem', 
          color: 'var(--text-secondary)',
          marginBottom: '3rem',
          lineHeight: '1.6'
        }}>
          For awesome kids 10-15 who want to create cool tech stuff!
        </p>
        
        <div style={{
          background: 'var(--surface)',
          padding: '3rem',
          borderRadius: '1rem',
          border: '1px solid var(--border)',
          textAlign: 'left',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <h2 style={{ marginBottom: '2rem', color: 'var(--text)' }}>Registration Form</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text)' }}>
                Student Name *
              </label>
              <input 
                type="text" 
                placeholder="Your awesome name"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  background: 'var(--background)',
                  color: 'var(--text)',
                  fontSize: '1rem'
                }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text)' }}>
                Age (10-15) *
              </label>
              <input 
                type="number" 
                min="10"
                max="15"
                placeholder="Between 10-15"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  background: 'var(--background)',
                  color: 'var(--text)',
                  fontSize: '1rem'
                }}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text)' }}>
                Parent Email *
              </label>
              <input 
                type="email" 
                placeholder="parent@email.com"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '1px solid var(--border)',
                  borderRadius: '0.5rem',
                  background: 'var(--background)',
                  color: 'var(--text)',
                  fontSize: '1rem'
                }}
              />
            </div>
            
            <button style={{
              width: '100%',
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              fontSize: '1.1rem',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '1rem'
            }}>
              Start My Tech Adventure! 🚀
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
