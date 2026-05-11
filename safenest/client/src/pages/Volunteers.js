// File: client/src/pages/Volunteers.js
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiHeart, FiUserCheck, FiArrowRight, FiShield, FiUsers } from 'react-icons/fi';
import './Volunteers.css';

const Volunteers = () => {
  return (
    <div className="volunteers-page">
      <Navbar />
      
      <section className="vol-hero">
        <div className="vol-hero-content">
          <h1>Community <span className="gradient-text">Volunteer Network</span></h1>
          <p>
            Direct access to local heroes. Whether you are looking to contribute your 
            skills or you are in a situation that requires an extra pair of hands, 
            SafeNEST connects you instantly.
          </p>
        </div>
      </section>

      <section className="vol-options-container">
        <div className="options-grid">
          
          {/* Option 1: I Want to Volunteer */}
          <div className="option-card glass-v">
            <div className="option-icon-wrapper blue-tint">
              <FiHeart className="option-icon" />
            </div>
            <h3>I Want to Volunteer</h3>
            <p>
              Join our verified network of first responders and helpers. 
              Upload your credentials, select your area of expertise, 
              and start making a difference in your city.
            </p>
            <ul className="option-features">
              <li><FiShield /> Identity Verification</li>
              <li><FiUsers /> Direct Community Impact</li>
            </ul>
            <Link to="/volunteer-register" className="vol-cta-btn blue-btn">
              Register as Volunteer <FiArrowRight />
            </Link>
          </div>

          {/* Option 2: I Need a Volunteer */}
          <div className="option-card glass-v">
            <div className="option-icon-wrapper green-tint">
              <FiUserCheck className="option-icon" />
            </div>
            <h3>I Need a Volunteer</h3>
            <p>
              Are you in a crisis? Browse our directory of verified volunteers 
              nearby. Filter by medical aid, transportation, or food 
              distribution to find the specific help you need.
            </p>
            <ul className="option-features">
              <li><FiShield /> Verified Profiles Only</li>
              <li><FiUsers /> Real-time Availability</li>
            </ul>
            <Link to="/need-volunteer" className="vol-cta-btn green-btn">
              Find a Volunteer <FiArrowRight />
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Volunteers;