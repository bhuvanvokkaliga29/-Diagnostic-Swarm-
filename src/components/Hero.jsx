import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, WifiOff, RefreshCcw } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg" style={{ backgroundImage: 'url(/hero-bg.png)' }}>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.div 
            className="badge badge-offline mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            Zero Internet. Instant Diagnosis. Smarter Every Farm.
          </motion.div>
          
          <h1 className="hero-title">
            Offline Federated <br/>
            <span className="text-gradient">Edge-AI Diagnostic Swarm</span>
          </h1>
          
          <p className="hero-subtitle">
            AI-powered disease detection that works without the internet and becomes smarter every day through Federated Learning.
          </p>
          
          <div className="hero-cta">
            <button className="btn-primary">
              Live Demo
            </button>
            <button className="btn-secondary">
              View Architecture
            </button>
          </div>
        </motion.div>

        <motion.div 
          className="hero-mockup-wrapper"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="phone-mockup glass-card">
            <div className="phone-screen">
              <div className="scanner-ui">
                <img src="/leaf-disease.png" alt="Leaf Scanning" className="scanning-image" />
                <div className="scan-line"></div>
                <div className="segmentation-overlay"></div>
              </div>
              
              <div className="scan-results">
                <div className="result-header">
                  <Leaf className="text-emerald" size={24} />
                  <span>Disease Detected</span>
                </div>
                <div className="result-details">
                  <div className="confidence">
                    <span>Rust / Powdery Mildew</span>
                    <span className="text-gradient">98% Match</span>
                  </div>
                  <p className="treatment">Treatment: Apply Fungicide immediately.</p>
                </div>
                
                <div className="status-bar">
                  <div className="status-item">
                    <WifiOff size={16} className="text-gold" />
                    <span>Offline Mode</span>
                  </div>
                  <div className="status-item">
                    <RefreshCcw size={16} className="text-cyan animate-spin" />
                    <span>Sync Pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
