import React from 'react';
import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  Heart, 
  Shield, 
  Award, 
  Handshake, 
  Zap, 
  BookOpen, 
  Globe 
} from 'lucide-react';

const CoreValuesSection = () => {
  const values = [
    { icon: Lightbulb, title: 'Innovation', desc: 'Pushing boundaries to build intelligent solutions that transform industries and uplift communities' },
    { icon: Heart, title: 'Integrity', desc: 'Upholding the highest standards of honesty, transparency, and accountability in everything we do' },
    { icon: Shield, title: 'Responsibility', desc: 'Ensuring our solutions are ethical, inclusive, and socially responsible' },
    { icon: Award, title: 'Excellence', desc: 'Striving for quality and precision in every product, service, and experience we deliver' },
    { icon: Handshake, title: 'Collaboration', desc: 'Building great innovation together through teamwork, partnerships, and shared knowledge' },
    { icon: Zap, title: 'Impact', desc: 'Solving real-world problems, creating value, and making a positive difference globally' },
    { icon: BookOpen, title: 'Learning & Growth', desc: 'Fostering continuous learning and adaptation in a rapidly changing tech landscape' },
    { icon: Globe, title: 'Accessibility', desc: 'Making technology useful, usable, and accessible to everyone regardless of background or geography' }
  ];

  return (
    <section className="values-section">
      <div className="values-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title">Core Values</h2>
          <p className="section-subtitle">
            The principles that guide everything we do
          </p>
        </motion.div>
        <div className="values-grid">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="value-card"
            >
              <div className="value-icon">
                <value.icon size={28} />
              </div>
              <h4 className="value-title">{value.title}</h4>
              <p className="value-desc">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValuesSection;