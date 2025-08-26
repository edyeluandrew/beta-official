import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const ObjectivesSection = () => {
  const objectives = [
    {
      title: 'Deliver High-Quality Tech Services',
      desc: 'Provide reliable, efficient, and innovative services in software development, AI integration, blockchain, and IT repair to meet current client needs and generate sustainable income.'
    },
    {
      title: 'Develop a Scalable Global Product',
      desc: 'Research, design, and launch a flagship technology product that solves a major real-world problem and gains global adoption.'
    },
    {
      title: 'Promote Ethical and Responsible Technology Use',
      desc: 'Ensure all solutions are built with ethical principles in mind, minimizing negative impacts while promoting fairness, inclusivity, and sustainability.'
    },
    {
      title: 'Empower Youth Through Training & Internships',
      desc: 'Offer mentorship, internship opportunities, and capacity-building programs to equip the next generation of tech innovators — especially in Africa.'
    },
    {
      title: 'Build a Strong Digital Presence and Brand Identity',
      desc: 'Establish BETA-TECH LABS as a trusted tech brand through branding, content, social media engagement, and thought leadership.'
    },
    {
      title: 'Foster Strategic Partnerships',
      desc: 'Collaborate with academic institutions, startups, and tech organizations to expand impact, share knowledge, and scale innovation.'
    },
    {
      title: 'Continuously Innovate',
      desc: 'Stay ahead of emerging technologies by investing in R&D, attending tech events, and fostering a culture of creativity and experimentation.'
    }
  ];

  return (
    <section className="objectives-section">
      <div className="objectives-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title">Our Objectives</h2>
          <p className="section-subtitle">
            Strategic goals driving our mission forward
          </p>
        </motion.div>
        <div className="objectives-grid">
          {objectives.map((objective, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="objective-item"
            >
              <div className="objective-number">{index + 1}</div>
              <div className="objective-content">
                <div className="objective-header">
                  <CheckCircle size={20} className="objective-icon" />
                  <h4 className="objective-title">{objective.title}</h4>
                </div>
                <p className="objective-desc">{objective.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ObjectivesSection;