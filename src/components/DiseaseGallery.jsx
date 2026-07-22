import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShieldAlert, CheckCircle2, Activity } from 'lucide-react';
import './DiseaseGallery.css';

const diseases = [
  { id: 1, name: 'Healthy Leaf', status: 'Healthy', confidence: '99%', severity: 'None', hue: 'hue-rotate-1', icon: CheckCircle2, color: '#00C853' },
  { id: 2, name: 'Leaf Rust', status: 'Infected', confidence: '98%', severity: 'High', hue: 'hue-rotate-2', icon: ShieldAlert, color: '#FF5252' },
  { id: 3, name: 'Powdery Mildew', status: 'Infected', confidence: '95%', severity: 'Medium', hue: 'hue-rotate-3', icon: Activity, color: '#FF9800' },
  { id: 4, name: 'Silkworm Grasserie', status: 'Critical', confidence: '97%', severity: 'Severe', hue: 'hue-rotate-4', icon: ShieldAlert, color: '#E91E63' },
  { id: 5, name: 'Pebrine', status: 'Infected', confidence: '94%', severity: 'High', hue: 'hue-rotate-5', icon: Activity, color: '#FF5252' },
  { id: 6, name: 'Flacherie', status: 'Infected', confidence: '96%', severity: 'Medium', hue: 'hue-rotate-6', icon: Activity, color: '#FF9800' }
];

const DiseaseGallery = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="section gallery-section" id="gallery" ref={ref}>
      <div className="container">
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Edge AI <span className="text-gradient">Diagnostics</span></h2>
          <p className="section-subtitle">Real-time identification of crop and sericulture diseases.</p>
        </motion.div>

        <div className="gallery-grid">
          {diseases.map((disease, index) => (
            <motion.div 
              key={disease.id}
              className="disease-card glass-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="disease-image-container">
                <img 
                  src="/leaf-disease.png" 
                  alt={disease.name} 
                  className={`disease-image ${disease.hue}`} 
                />
                <div className="ai-overlay">
                  <div className="scan-box"></div>
                  <div className="confidence-badge" style={{ color: disease.color, borderColor: disease.color }}>
                    <disease.icon size={14} />
                    <span>{disease.confidence} Match</span>
                  </div>
                </div>
              </div>
              
              <div className="disease-info">
                <h3>{disease.name}</h3>
                <div className="disease-stats">
                  <div className="stat">
                    <span className="stat-label">Status</span>
                    <span className="stat-value" style={{ color: disease.color }}>{disease.status}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Severity</span>
                    <span className="stat-value">{disease.severity}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiseaseGallery;
