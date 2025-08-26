import React from 'react';
import { motion } from 'framer-motion';
import { Code, Brain, Shield, Wrench, Users } from 'lucide-react';

const ServicesSection = ({ canvasRef, animation2Active }) => {
  const services = [
    { icon: Code, title: 'Software & App Development', desc: 'Custom solutions tailored to your needs' },
    { icon: Brain, title: 'AI Solutions & Integration', desc: 'Intelligent systems that transform businesses' },
    { icon: Shield, title: 'Blockchain Technology', desc: 'Secure and decentralized solutions' },
    { icon: Wrench, title: 'IT & Computer Repair', desc: 'Professional technical support services' },
    { icon: Users, title: 'Internship Opportunities', desc: 'Empowering the next generation of innovators' }
  ];

  return (
    <section className="services-section">
      <div className="services-canvas-container">
        <canvas 
          ref={canvasRef} 
          className={`services-canvas ${animation2Active ? 'active' : ''}`}
        />
      </div>
      <div className="services-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            Comprehensive technology solutions for the digital age
          </p>
        </motion.div>
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="service-card"
            >
              <div className="service-icon">
                <service.icon size={32} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;