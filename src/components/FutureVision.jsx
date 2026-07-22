import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Satellite, Map, Hexagon, CloudRain, Cpu } from 'lucide-react';
import './FutureVision.css';

const FutureVision = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="section future-section" id="vision" ref={ref}>
      <div className="container">
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">The <span className="text-gradient">Future Vision</span></h2>
          <p className="section-subtitle">Beyond smartphones. Autonomous agricultural intelligence.</p>
        </motion.div>

        <div className="vision-content">
          <motion.div 
            className="vision-image-container glass-card"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <img src="/drone-farm.png" alt="Futuristic Drone Monitoring" className="vision-image" />
            
            {/* Holographic UI Overlays */}
            <div className="holo-overlay holo-1">
              <Satellite size={16} className="text-cyan" />
              <span>Sat-Link Active</span>
            </div>
            
            <div className="holo-overlay holo-2">
              <Map size={16} className="text-emerald" />
              <span>Digital Twin Sync</span>
            </div>

            <div className="holo-grid"></div>
          </motion.div>

          <motion.div 
            className="vision-features"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="vision-feature glass-card">
              <div className="feature-icon bg-cyan-dim">
                <Hexagon className="text-cyan" size={24} />
              </div>
              <div>
                <h3>Drone Swarms</h3>
                <p>Autonomous drones scanning vast plantations, syncing with edge devices for complete coverage.</p>
              </div>
            </div>

            <div className="vision-feature glass-card">
              <div className="feature-icon bg-emerald-dim">
                <Map className="text-emerald" size={24} />
              </div>
              <div>
                <h3>Digital Twin Farms</h3>
                <p>Real-time 3D simulation of entire agricultural ecosystems predicting yield and disease outbreaks.</p>
              </div>
            </div>

            <div className="vision-feature glass-card">
              <div className="feature-icon bg-gold-dim">
                <CloudRain className="text-gold" size={24} />
              </div>
              <div>
                <h3>Micro-Climate AI</h3>
                <p>IoT sensors integrated with federated networks to provide hyperlocal weather intelligence.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FutureVision;
