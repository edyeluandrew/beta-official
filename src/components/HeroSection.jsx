import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HeroSection = ({ canvasRef, animation1Active }) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section className="hero-section">
      <div className="hero-canvas-container">
        <canvas 
          ref={canvasRef} 
          className={`hero-canvas ${animation1Active ? 'active' : ''}`}
        />
      </div>
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hero-text"
          style={{ y }}
        >
          <h1 className="hero-title">
            <span className="brand-name">BETA-TECH LABS</span>
            <span className="hero-tagline">"Dream it. Build it"</span>
          </h1>
          <p className="hero-subtitle">
            Your Partner in Digital Transformation and Innovation
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="hero-cta"
          >
            <button className="cta-button primary">
              Start Your Journey
            </button>
            <button className="cta-button secondary">
              Learn More
            </button>
          </motion.div>
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="scroll-indicator"
        >
          <ChevronDown size={24} />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;