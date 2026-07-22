import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, WifiOff, ShieldCheck, Cpu, TrendingDown, Leaf } from 'lucide-react';
import './Benefits.css';

const benefits = [
  { id: 1, title: '95% Faster', desc: 'Real-time diagnosis compared to cloud upload delays.', icon: Zap, color: '#FFC107' },
  { id: 2, title: 'Zero Internet', desc: 'Works fully offline in the most remote agricultural areas.', icon: WifiOff, color: '#00E5FF' },
  { id: 3, title: '100% Private', desc: 'Images never leave the device. Only encrypted weights sync.', icon: ShieldCheck, color: '#00C853' },
  { id: 4, title: 'Edge AI', desc: 'Optimized MobileNet & YOLO models running locally.', icon: Cpu, color: '#E91E63' },
  { id: 5, title: '-40% Crop Loss', desc: 'Early detection prevents the spread of infectious diseases.', icon: TrendingDown, color: '#FF5252' },
  { id: 6, title: '+25% Yield', desc: 'Healthier crops and higher silk production for farmers.', icon: Leaf, color: '#8BC34A' }
];

const Benefits = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="section benefits-section" id="benefits" ref={ref}>
      <div className="container">
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Transforming <span className="text-gradient">Agriculture</span></h2>
          <p className="section-subtitle">Real metrics driving real impact for millions of farmers.</p>
        </motion.div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={benefit.id}
              className="benefit-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="benefit-icon" style={{ color: benefit.color }}>
                <benefit.icon size={36} />
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
