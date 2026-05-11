// File: client/src/pages/Alerts.js
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FiAlertTriangle, FiWind, FiCloudRain, FiZap, FiMap, FiBell, FiInfo } from 'react-icons/fi';
import './Alerts.css';

const Alerts = () => {
  // Sample data to make the page look active immediately
  const [alerts] = useState([
    { id: 1, type: 'Flood', severity: 'Critical', location: 'Coastal Regions', time: '5 mins ago', msg: 'Rapid water level rise detected. Immediate evacuation advised for Zone A.' },
    { id: 2, type: 'Cyclone', severity: 'High', location: 'Bay of Bengal', time: '45 mins ago', msg: 'Cyclone moving Northwest at 85km/h. Secure all outdoor equipment.' },
    { id: 3, type: 'Wildfire', severity: 'Medium', location: 'Northern Forest', time: '2 hours ago', msg: 'Containment at 40%. Smoke advisory in effect for surrounding cities.' }
  ]);

  return (
    <div className="alerts-page">
      <Navbar />
      
      <main className="alerts-container">
        <header className="alerts-header-section">
          <h1>Live <span className="gradient-text">Safety Alerts</span></h1>
          <p>Real-time emergency updates synchronized with global disaster monitoring systems.</p>
        </header>

        <div className="alerts-main-grid">
          {/* Active Alerts Feed */}
          <section className="feed-column">
            <h3 className="column-title"><FiBell /> Active Notifications</h3>
            <div className="alerts-stack">
              {alerts.map(alert => (
                <div key={alert.id} className={`alert-card-item ${alert.severity.toLowerCase()}`}>
                  <div className="alert-icon-wrapper">
                    {alert.type === 'Flood' ? <FiCloudRain /> : alert.type === 'Cyclone' ? <FiWind /> : <FiZap />}
                  </div>
                  <div className="alert-body">
                    <div className="alert-top">
                      <span className="alert-category">{alert.type}</span>
                      <span className="alert-timestamp">{alert.time}</span>
                    </div>
                    <h4>{alert.location}</h4>
                    <p>{alert.msg}</p>
                    <div className="severity-pill">{alert.severity} Severity</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Sidebar Tools */}
          <aside className="alerts-sidebar-column">
            <div className="sidebar-widget glass-effect">
              <h3><FiMap /> Visual Radar</h3>
              <div className="radar-display">
                <div className="radar-circle"></div>
                <div className="radar-line"></div>
                <p>Scanning local area...</p>
              </div>
              <button className="btn-radar-expand">View Interactive Map</button>
            </div>

            <div className="sidebar-widget info-widget">
              <h3><FiInfo /> Emergency Protocol</h3>
              <ul className="protocol-list">
                <li>Check your <strong>Digital ID</strong> is accessible offline.</li>
                <li>Ensure your emergency contact is notified.</li>
                <li>Identify the nearest SafeNEST volunteer hub.</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Alerts;