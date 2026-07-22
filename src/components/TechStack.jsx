import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Database, Box, Server, Smartphone, Cpu } from 'lucide-react';
import './TechStack.css';

const techItems = [
  { name: 'TensorFlow Lite', category: 'Edge AI', icon: Cpu, color: '#FF9800' },
  { name: 'MobileNetV3', category: 'Classification', icon: Box, color: '#00C853' },
  { name: 'Flower FL', category: 'Federated Learning', icon: NetworkIcon, color: '#00E5FF' },
  { name: 'OpenCV', category: 'Computer Vision', icon: Code2, color: '#F44336' },
  { name: 'DeepLabV3', category: 'Segmentation', icon: Box, color: '#9C27B0' },
  { name: 'FastAPI', category: 'Backend Server', icon: Server, color: '#009688' },
  { name: 'Flutter', category: 'Mobile App', icon: Smartphone, color: '#2196F3' },
  { name: 'SQLite', category: 'Local DB', icon: Database, color: '#3F51B5' },
  { name: 'AWS', category: 'Cloud Infrastructure', icon: Server, color: '#FF9900' },
  { name: 'YOLO', category: 'Object Detection', icon: ScanIcon, color: '#E91E63' }
];

function NetworkIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="16" y="16" width="6" height="6" rx="1"></rect>
      <rect x="2" y="16" width="6" height="6" rx="1"></rect>
      <rect x="9" y="2" width="6" height="6" rx="1"></rect>
      <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path>
      <path d="M12 12V8"></path>
    </svg>
  );
}

function ScanIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
      <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
      <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
      <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
      <line x1="7" y1="12" x2="17" y2="12"></line>
    </svg>
  );
}


const TechStack = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="section tech-section" id="tech" ref={ref}>
      <div className="container">
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Powered by <span className="text-gradient">Modern Tech</span></h2>
          <p className="section-subtitle">A robust stack enabling real-time edge processing and secure federated updates.</p>
        </motion.div>

        <div className="tech-grid">
          {techItems.map((tech, index) => (
            <motion.div 
              key={tech.name}
              className="tech-card glass-card"
              initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
              animate={inView ? { opacity: 1, scale: 1, rotateX: 0 } : { opacity: 0, scale: 0.8, rotateX: -15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 10,
                boxShadow: `0 10px 30px ${tech.color}40`,
                borderColor: `${tech.color}80`
              }}
            >
              <div className="tech-icon" style={{ color: tech.color, background: `${tech.color}15` }}>
                <tech.icon size={32} />
              </div>
              <h4>{tech.name}</h4>
              <p>{tech.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
