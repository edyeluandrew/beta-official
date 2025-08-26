import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="about-header"
        >
          <h2 className="section-title">About Us</h2>
          <h3 className="about-subtitle">The BETA-TECH LABS Story</h3>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="about-story"
        >
          <p className="story-text">
            BETA-TECH LABS was founded by a team of four driven students who first came together 
            during AI FEST 2025. Collaborating for a hackathon, we developed an AI-powered pest 
            and disease detector. Inspired by that success and united by a shared vision, we decided 
            to merge our diverse skills and talents to build innovative technology products that will 
            make a global impact.
          </p>
          <p className="story-text">
            We are a committed, supportive team of bright minds focused on shaping a brighter future, 
            regardless of the daily challenges we face. What keeps us moving forward is our passion 
            for continuous learning and the acceptance that growth comes from embracing new knowledge every day.
          </p>
          <p className="story-text">
            Learning is the glue that binds us, and we firmly believe it will be the key to our success. 
            Our ambition is sky-high — we're aiming for the moon, but even if we don't reach it, we know 
            we will still land among the stars.
          </p>
          <div className="motto-section">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="motto-card"
            >
              <Star size={32} className="motto-icon" />
              <h4 className="motto-title">Our Motto</h4>
              <p className="motto-text">
                "Dream it. Build it. Don't dream it if you don't want to build it."
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;