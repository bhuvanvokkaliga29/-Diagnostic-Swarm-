import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Smartphone, BrainCircuit, ShieldCheck, Lock } from 'lucide-react';
import './FederatedNetwork.css';

const FederatedNetwork = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  // Generate 20 dummy nodes
  const nodes = Array.from({ length: 20 }, (_, i) => i);

  return (
    <section className="section federated-section" id="federated" ref={ref}>
      <div className="container">
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="badge mb-4">Privacy-Preserving AI</div>
          <h2 className="section-title">Federated <span className="text-gradient">Learning Swarm</span></h2>
          <p className="section-subtitle">Models learn locally. Only encrypted intelligence is shared, never your data.</p>
        </motion.div>

        <div className="network-visualization glass-card">
          <div className="network-center">
            <motion.div 
              className="central-brain"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="brain-glow"></div>
              <BrainCircuit size={64} className="text-cyan relative z-10" />
              <div className="central-label">Global AI Model</div>
            </motion.div>
          </div>

          <div className="network-nodes">
            {nodes.map((node, i) => {
              // Distribute nodes in a circle
              const angle = (i / nodes.length) * Math.PI * 2;
              const radius = 250;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <React.Fragment key={node}>
                  {/* Connection Line */}
                  <motion.div 
                    className="network-line"
                    style={{
                      left: '50%',
                      top: '50%',
                      width: radius,
                      transform: `rotate(${angle}rad)`,
                      transformOrigin: '0 0'
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={inView ? { scaleX: 1, opacity: 0.5 } : { scaleX: 0, opacity: 0 }}
                    transition={{ duration: 1, delay: i * 0.05 }}
                  >
                    <div className="data-packet">
                      <Lock size={12} className="text-emerald" />
                    </div>
                  </motion.div>

                  {/* Node */}
                  <motion.div 
                    className="network-node"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.05 + 0.5 }}
                  >
                    <Smartphone size={24} className="text-gold" />
                    <div className="node-pulse"></div>
                  </motion.div>
                </React.Fragment>
              );
            })}
          </div>

          <div className="privacy-features">
            <motion.div 
              className="privacy-badge"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 2 }}
            >
              <ShieldCheck className="text-emerald" size={20} />
              <span>Zero Data Upload</span>
            </motion.div>
            <motion.div 
              className="privacy-badge"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 2.2 }}
            >
              <Lock className="text-gold" size={20} />
              <span>Encrypted Weights</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FederatedNetwork;
