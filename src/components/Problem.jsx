import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { WifiOff, CloudOff, Clock, TrendingDown } from 'lucide-react';
import './Problem.css';

const Problem = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="section problem-section" id="problem" ref={ref}>
      <div className="container">
        <motion.div 
          className="problem-header text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">The Connectivity <span className="text-gradient">Bottleneck</span></h2>
          <p className="section-subtitle">Traditional AI fails where it's needed most.</p>
        </motion.div>

        <div className="problem-grid">
          <motion.div 
            className="problem-image-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <div className="image-container glass-card">
              <img src="/farmer-no-signal.png" alt="Farmer with poor signal" className="problem-image" />
              
              <div className="floating-alert alert-1">
                <WifiOff className="text-gold" size={20} />
                <span>No Signal</span>
              </div>
              
              <div className="floating-alert alert-2">
                <CloudOff className="text-red" size={20} />
                <span>Upload Failed</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="problem-cards"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div className="glass-card problem-card" variants={itemVariants}>
              <div className="icon-wrapper bg-red-dim">
                <WifiOff className="text-red" size={24} />
              </div>
              <div>
                <h3>No Internet</h3>
                <p>90% of rural areas suffer from poor or no connectivity, making cloud AI useless.</p>
              </div>
            </motion.div>
            
            <motion.div className="glass-card problem-card" variants={itemVariants}>
              <div className="icon-wrapper bg-orange-dim">
                <CloudOff className="text-orange" size={24} />
              </div>
              <div>
                <h3>Cloud Dependency</h3>
                <p>Large upload latency and high bandwidth usage render real-time diagnosis impossible.</p>
              </div>
            </motion.div>

            <motion.div className="glass-card problem-card" variants={itemVariants}>
              <div className="icon-wrapper bg-yellow-dim">
                <Clock className="text-gold" size={24} />
              </div>
              <div>
                <h3>Slow Diagnosis</h3>
                <p>Delay in diagnosis allows diseases to spread rapidly across plantations.</p>
              </div>
            </motion.div>

            <motion.div className="glass-card problem-card" variants={itemVariants}>
              <div className="icon-wrapper bg-red-dim">
                <TrendingDown className="text-red" size={24} />
              </div>
              <div>
                <h3>Crop Losses</h3>
                <p>Static AI models and delays increase crop losses daily for farmers.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
