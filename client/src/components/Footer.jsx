import React from 'react';
import { Link } from 'react-router-dom';
import { Orbit, Mail, MapPin, MessageSquare, ShieldAlert } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <Orbit className="footer-logo-icon animate-spin-slow" />
              <span>SATURN<span className="dot">.</span></span>
            </Link>
            <p className="footer-desc">
              Building next-generation web, mobile, and AI products for the global market, while fostering the next wave of top engineering talent from Chennai.
            </p>
            <div className="footer-hq">
              <MapPin size={18} className="hq-icon" />
              <div>
                <p className="hq-title">Chennai Headquarters</p>
                <p className="hq-detail">12, Space Tech Park, OMR, Chennai, TN, India - 600096</p>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Ecosystem</h4>
            <ul className="footer-links-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
            </ul>
          </div>

          {/* Programs Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Talent</h4>
            <ul className="footer-links-list">
              <li><Link to="/internships">Internship Programs</Link></li>
              <li><Link to="/careers">Careers & Hiring</Link></li>
              <li><Link to="/ai-products">AI Sandbox</Link></li>
              <li><Link to="/contact">Get in Touch</Link></li>
            </ul>
          </div>

          {/* Contact Actions */}
          <div className="footer-actions">
            <h4 className="footer-col-title">Connect</h4>
            <p className="footer-desc-sm">Ready to build? Initiate a conversation with our product design team.</p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <MessageSquare size={16} />
              <span>WhatsApp Chat</span>
            </a>
            <a href="mailto:hello@saturn.tech" className="footer-email-link">
              <Mail size={16} />
              <span>hello@saturn.tech</span>
            </a>
          </div>
        </div>

        {/* Bottom copyright & admin entry */}
        <div className="footer-bottom">
          <p className="copyright">&copy; {new Date().getFullYear()} Saturn Technologies. All rights reserved.</p>
          <div className="footer-bottom-right">
            <Link to="/admin" className="admin-console-link">
              <ShieldAlert size={14} />
              <span>Admin Console</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
