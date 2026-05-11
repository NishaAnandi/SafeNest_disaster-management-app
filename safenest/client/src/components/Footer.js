import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiHeart } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section about">
            <div className="footer-logo">
              <div className="logo-icon">
                <svg viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" fill="url(#gradient2)" />
                  <path d="M20 8L28 24H12L20 8Z" fill="white" />
                  <path d="M14 26H26V30H14V26Z" fill="white" />
                  <circle cx="20" cy="18" r="3" fill="url(#gradient2)" />
                  <defs>
                    <linearGradient id="gradient2" x1="0" y1="0" x2="40" y2="40">
                      <stop stopColor="#4a9eca" />
                      <stop offset="1" stopColor="#68b984" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span>Safe<span className="highlight">NEST</span></span>
            </div>
            <p className="about-text">
              SafeNest is your trusted partner in disaster preparedness and response. 
            </p>
            <div className="social-links">
              <a href="#"><FiFacebook /></a>
              <a href="#"><FiTwitter /></a>
              <a href="#"><FiInstagram /></a>
              <a href="#"><FiLinkedin /></a>
            </div>
          </div>

          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/alerts">Alerts</Link></li>
              <li><Link to="/volunteers">Volunteers</Link></li>
            </ul>
          </div>

          <div className="footer-section resources">
            <h3>Resources</h3>
            <ul>
              {/* UPDATED: Links now point to dynamic info routes */}
              <li><Link to="/info/emergency-guidelines">Emergency Guidelines</Link></li>
              <li><Link to="/info/disaster-preparedness">Disaster Preparedness</Link></li>
              <li><Link to="/info/first-aid-tips">First Aid Tips</Link></li>
              <li><Link to="/info/safety-protocols">Safety Protocols</Link></li>
              <li><Link to="/info/faq">FAQ</Link></li>
            </ul>
          </div>

          <div className="footer-section contact">
            <h3>Contact Us</h3>
            <div className="contact-info">
              <div className="contact-item">
                <FiMapPin />
                <span>123 Safety Street, Secure City, TN</span>
              </div>
              <div className="contact-item">
                <FiPhone />
                <span>Emergency: 1800-SAFENEST</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 SafeNest. Made with <FiHeart className="heart" /> for a safer world.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;