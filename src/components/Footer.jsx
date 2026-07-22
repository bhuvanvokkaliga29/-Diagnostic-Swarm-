import React from 'react';
import { GitBranch, FileText, Users, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="footer-logo">Diag<span className="text-gradient">Swarm</span></h2>
            <p className="footer-desc">Offline Federated Edge-AI Diagnostic Swarm. Bringing the power of multi-billion dollar AI infrastructure directly to the farmer's pocket without requiring the internet.</p>
            <div className="made-with">
              Made with <span className="text-cyan">AI</span> + <span className="text-emerald">Edge Computing</span> + <span className="text-gold">Federated Learning</span>
            </div>
          </div>
          
          <div className="footer-links-group">
            <h3>Resources</h3>
            <ul>
              <li><a href="#"><FileText size={16} /> Documentation</a></li>
              <li><a href="#"><GitBranch size={16} /> GitHub Repository</a></li>
              <li><a href="#"><FileText size={16} /> Research Paper</a></li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h3>Connect</h3>
            <ul>
              <li><a href="#"><Users size={16} /> Hackathon Team</a></li>
              <li><a href="#"><Mail size={16} /> Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} DiagSwarm. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
