import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Camera, Cpu, ScanLine, Brain, Stethoscope, 
  BookOpen, Lock, Server, Network, ArrowDown 
} from 'lucide-react';
import './Architecture.css';

const steps = [
  { id: 1, title: 'Image Capture', icon: Camera, desc: 'Farmer captures leaf image offline' },
  { id: 2, title: 'AI Edge Device', icon: Cpu, desc: 'Local processing begins on smartphone' },
  { id: 3, title: 'Image Segmentation', icon: ScanLine, desc: 'Isolating the diseased area' },
  { id: 4, title: 'Disease Classification', icon: Brain, desc: 'Offline MobileNetV3 inference' },
  { id: 5, title: 'Treatment Recommendation', icon: Stethoscope, desc: 'Instant actionable advice' },
  { id: 6, title: 'Local Learning', icon: BookOpen, desc: 'Model adapts to new local data' },
  { id: 7, title: 'Encrypted Update', icon: Lock, desc: 'Weights encrypted when online' },
  { id: 8, title: 'Federated Server', icon: Server, desc: 'Aggregates global intelligence' },
  { id: 9, title: 'Global AI Model', icon: Network, desc: 'Distributes smarter model to all' },
];

const Architecture = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="section arch-section" id="architecture" ref={ref}>
      <div className="container">
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">How It <span className="text-gradient">Works</span></h2>
          <p className="section-subtitle">A seamless pipeline from edge detection to global intelligence.</p>
        </motion.div>

        <div className="arch-workflow">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <motion.div 
                className="arch-step glass-card"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="step-icon">
                  <step.icon size={28} className="text-cyan" />
                </div>
                <div className="step-content">
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </motion.div>
              
              {index < steps.length - 1 && (
                <motion.div 
                  className="arch-arrow"
                  initial={{ opacity: 0, height: 0 }}
                  animate={inView ? { opacity: 1, height: 40 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.1 }}
                >
                  <ArrowDown size={24} className="glow-arrow" />
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Architecture;
