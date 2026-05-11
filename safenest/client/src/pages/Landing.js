import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getGlobalDisasters } from '../services/weatherApi';
import { FiArrowRight, FiShield, FiUsers, FiHeart, FiAlertTriangle, FiMapPin, FiClock } from 'react-icons/fi';
import './Landing.css';

const Landing = () => {
  const [disasters, setDisasters] = useState([]);

  useEffect(() => {
    setDisasters(getGlobalDisasters());
  }, []);

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'Critical': return 'critical';
      case 'High': return 'high';
      case 'Medium': return 'medium';
      default: return 'low';
    }
  };

  return (
    <div className="landing-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Your Safety, <br />
              <span className="gradient-text">Our Priority</span>
            </h1>
            <p className="hero-description">
              SafeNest connects communities, volunteers, and resources during disasters. 
              Get real-time alerts, access emergency resources, and help those in need 
              with our comprehensive disaster management platform.
            </p>
            <div className="hero-buttons">
              <Link to="/signup" className="btn btn-primary">
                Get Started <FiArrowRight />
              </Link>
              <Link to="/alerts" className="btn btn-secondary">
                View Alerts
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Users Protected</span>
              </div>
              <div className="stat">
                <span className="stat-number">5K+</span>
                <span className="stat-label">Active Volunteers</span>
              </div>
              <div className="stat">
                <span className="stat-number">100+</span>
                <span className="stat-label">Cities Covered</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image">
              <div className="floating-card card-1">
                <FiShield className="card-icon" />
                <span>24/7 Alerts</span>
              </div>
              <div className="floating-card card-2">
                <FiUsers className="card-icon" />
                <span>Volunteer Network</span>
              </div>
              <div className="floating-card card-3">
                <FiHeart className="card-icon" />
                <span>Community Support</span>
              </div>
              <div className="hero-graphic">
                <svg viewBox="0 0 400 400" fill="none" xmlns="[w3.org](http://www.w3.org/2000/svg)">
                  <circle cx="200" cy="200" r="180" stroke="url(#heroGradient)" strokeWidth="2" strokeDasharray="10 5" />
                  <circle cx="200" cy="200" r="140" stroke="url(#heroGradient)" strokeWidth="2" opacity="0.6" />
                  <circle cx="200" cy="200" r="100" fill="url(#heroGradient)" opacity="0.1" />
                  <path d="M200 80L240 160H160L200 80Z" fill="url(#heroGradient)" />
                  <path d="M170 180H230V220H170V180Z" fill="url(#heroGradient)" />
                  <circle cx="200" cy="130" r="15" fill="white" />
                  <defs>
                    <linearGradient id="heroGradient" x1="0" y1="0" x2="400" y2="400">
                      <stop stopColor="#4a9eca" />
                      <stop offset="1" stopColor="#68b984" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="[w3.org](http://www.w3.org/2000/svg)">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="var(--bg-secondary)" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-container">
          <div className="section-header">
            <h2>Why Choose <span className="gradient-text">SafeNest</span>?</h2>
            <p>Comprehensive disaster management tools designed to keep you safe and connected.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 48 48" fill="none" xmlns="[w3.org](http://www.w3.org/2000/svg)">
                  <rect width="48" height="48" rx="12" fill="url(#iconGradient1)" fillOpacity="0.1" />
                  <path d="M24 12L32 28H16L24 12Z" stroke="url(#iconGradient1)" strokeWidth="2" />
                  <rect x="18" y="30" width="12" height="6" rx="1" stroke="url(#iconGradient1)" strokeWidth="2" />
                  <defs>
                    <linearGradient id="iconGradient1" x1="0" y1="0" x2="48" y2="48">
                      <stop stopColor="#4a9eca" />
                      <stop offset="1" stopColor="#68b984" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3>Digital ID Card</h3>
              <p>Create your disaster digital identity card for quick identification during emergencies with vital medical information.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 48 48" fill="none" xmlns="[w3.org](http://www.w3.org/2000/svg)">
                  <rect width="48" height="48" rx="12" fill="url(#iconGradient2)" fillOpacity="0.1" />
                  <path d="M24 14V24L30 28" stroke="url(#iconGradient2)" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="24" cy="24" r="12" stroke="url(#iconGradient2)" strokeWidth="2" />
                  <defs>
                    <linearGradient id="iconGradient2" x1="0" y1="0" x2="48" y2="48">
                      <stop stopColor="#4a9eca" />
                      <stop offset="1" stopColor="#68b984" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3>Real-time Alerts</h3>
              <p>Get instant notifications about disasters and weather emergencies specific to your location.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 48 48" fill="none" xmlns="[w3.org](http://www.w3.org/2000/svg)">
                  <rect width="48" height="48" rx="12" fill="url(#iconGradient3)" fillOpacity="0.1" />
                  <circle cx="24" cy="18" r="6" stroke="url(#iconGradient3)" strokeWidth="2" />
                  <path d="M14 36C14 30.4772 18.4772 26 24 26C29.5228 26 34 30.4772 34 36" stroke="url(#iconGradient3)" strokeWidth="2" />
                  <defs>
                    <linearGradient id="iconGradient3" x1="0" y1="0" x2="48" y2="48">
                      <stop stopColor="#4a9eca" />
                      <stop offset="1" stopColor="#68b984" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3>Volunteer Network</h3>
              <p>Connect with verified volunteers or register to help others during emergencies in your area.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 48 48" fill="none" xmlns="[w3.org](http://www.w3.org/2000/svg)">
                  <rect width="48" height="48" rx="12" fill="url(#iconGradient4)" fillOpacity="0.1" />
                  <rect x="12" y="18" width="24" height="18" rx="2" stroke="url(#iconGradient4)" strokeWidth="2" />
                  <path d="M18 18V14C18 12.3431 19.3431 11 21 11H27C28.6569 11 30 12.3431 30 14V18" stroke="url(#iconGradient4)" strokeWidth="2" />
                  <defs>
                    <linearGradient id="iconGradient4" x1="0" y1="0" x2="48" y2="48">
                      <stop stopColor="#4a9eca" />
                      <stop offset="1" stopColor="#68b984" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3>Resource Sharing</h3>
              <p>Request or offer essential resources like food, water, medicines, and shelter during crisis situations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Disasters Section */}
      <section className="disasters">
        <div className="section-container">
          <div className="section-header">
            <h2>Global <span className="gradient-text">Disaster Reports</span></h2>
            <p>Stay informed about major weather events and disasters happening around the world.</p>
          </div>
          <div className="disasters-grid">
            {disasters.map((disaster) => (
              <div key={disaster.id} className={`disaster-card ${getSeverityClass(disaster.severity)}`}>
                <div className="disaster-header">
                  <span className={`severity-badge ${getSeverityClass(disaster.severity)}`}>
                    {disaster.severity}
                  </span>
                  <span className="disaster-type">
                    <FiAlertTriangle />
                    {disaster.type}
                  </span>
                </div>
                <div className="disaster-body">
                  <div className="disaster-location">
                    <FiMapPin />
                    <span>{disaster.location}</span>
                  </div>
                  <div className="disaster-info">
                    {disaster.magnitude && <span>Magnitude: {disaster.magnitude}</span>}
                    {disaster.affected && <span>Affected: {disaster.affected}</span>}
                    {disaster.area && <span>Area: {disaster.area}</span>}
                    {disaster.windSpeed && <span>Wind: {disaster.windSpeed}</span>}
                  </div>
                </div>
                <div className="disaster-footer">
                  <FiClock />
                  <span>{disaster.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Make a Difference?</h2>
          <p>Join thousands of volunteers and community members working together to build disaster resilience.</p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn btn-primary btn-large">
              Join SafeNest Today
            </Link>
            <Link to="/volunteers" className="btn btn-outline btn-large">
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
