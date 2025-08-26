import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb } from 'lucide-react';

const VisionMissionSection = ({ canvasRef, animation3Active }) => {
  return (
    <section className="vision-mission-section">
      <div className="vision-canvas-container">
        <canvas 
          ref={canvasRef} 
          className={`vision-canvas ${animation3Active ? 'active' : ''}`}
        />
      </div>
      <div className="vision-mission-content">
        <div className="vision-mission-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="vision-card"
          >
            <div className="card-icon">
              <Target size={40} />
            </div>
            <h3 className="card-title">Vision</h3>
            <p className="card-content">
              To become a globally recognized technology leader by building transformative 
              digital products and solutions that empower communities, fuel innovation, 
              and shape the future.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="mission-card"
          >
            <div className="card-icon">
              <Lightbulb size={40} />
            </div>
            <h3 className="card-title">Mission</h3>
            <p className="card-content">
              To build intelligent technologies that solve real-world problems, 
              drive digital transformation, and empower people everywhere.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;