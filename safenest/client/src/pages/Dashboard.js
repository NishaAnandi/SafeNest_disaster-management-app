// File: client/src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import Navbar from '../components/Navbar';
import { 
  FiUser, FiPhone, FiDroplet, FiMapPin, FiActivity, 
  FiCloudDrizzle, FiAlertTriangle, FiAlertCircle, FiWind 
} from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
  const [idCard, setIdCard] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Fetch User ID Card Data
        const idRes = await userAPI.getIDCard();
        setIdCard(idRes.data);
        
        // 2. Fetch Live Weather if city exists
        if (idRes.data?.city) {
          const weatherRes = await userAPI.getWeather(idRes.data.city);
          setWeather(weatherRes.data);
        }
      } catch (err) {
        console.log("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading-screen">Loading SafeNest Dashboard...</div>;

  // Logic for Dynamic Alerts
  const weatherMain = weather?.weather[0].main;
  const isDangerous = weatherMain === 'Rain' || weatherMain === 'Thunderstorm' || weatherMain === 'Haze';

  return (
    <div className="dashboard-page">
      <Navbar />
      
      <div className="dashboard-container">
        {/* LEFT COLUMN: Sidebar Digital ID */}
        <aside className="id-sidebar-section">
          <div className="sidebar-card glass">
            <div className="id-badge-header">
              <div className="id-avatar-circle"><FiUser /></div>
              <h3>Digital Identity</h3>
            </div>
            
            {idCard ? (
              <div className="id-content">
                <div className="id-name">{idCard.firstName} {idCard.lastName}</div>
                <div className="id-number">{idCard.cardNumber}</div>
                
                <div className="id-info-grid">
                  <div className="info-item">
                    <FiDroplet className="icon-a" /> 
                    <span>Blood: <strong>{idCard.bloodGroup}</strong></span>
                  </div>
                  <div className="info-item">
                    <FiPhone className="icon-b" /> 
                    <span>Emergency: <strong>{idCard.emergencyContact}</strong></span>
                  </div>
                  <div className="info-item">
                    <FiMapPin className="icon-c" /> 
                    <span>{idCard.city}</span>
                  </div>
                </div>

                <div className="id-medical-box">
                  <strong>Medical:</strong> {idCard.medicalConditions || "None"}
                </div>

                <div className={`id-medical-box warning ${idCard.allergies && idCard.allergies.toLowerCase() !== 'none' ? 'has-allergy' : ''}`}>
                  <FiAlertCircle className="mini-icon" />
                  <div>
                    <strong>Allergies:</strong> {idCard.allergies || "None"}
                  </div>
                </div>
              </div>
            ) : (
              <div className="id-empty">
                <p>Digital ID Not Created</p>
                <button className="setup-btn" onClick={() => window.location.href='/id-card-form'}>Setup ID</button>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT COLUMN: Main Dashboard Content */}
        <main className="dashboard-main-section">
          <div className="welcome-banner">
            <h2>Welcome back, <span className="gradient-text">{idCard?.firstName || 'Resident'}</span></h2>
            <div className="city-chip"><FiMapPin /> {idCard?.city || "Chennai"}</div>
          </div>

          {/* Real-time Weather Hero */}
          <div className="weather-hero glass">
            <div className="weather-main-info">
              {weather ? (
                <img 
                  src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`} 
                  alt="weather icon" 
                  className="weather-img"
                />
              ) : <FiCloudDrizzle className="weather-icon" />}
              
              <div className="temp-block">
                <h1>{weather ? Math.round(weather.main.temp) : '--'}°C</h1>
                <p>{weather ? weather.weather[0].description : 'Fetching weather...'}</p>
              </div>
            </div>

            {weather && (
              <div className="weather-details">
                <div className="w-detail"><span><FiDroplet /> Humidity</span> {weather.main.humidity}%</div>
                <div className="w-detail"><span><FiWind /> Wind</span> {weather.wind.speed} m/s</div>
              </div>
            )}
          </div>

          {/* Area Specific Alerts */}
          <div className="alerts-section">
            <h3>Active Alerts for {idCard?.city || 'Your Area'}</h3>
            <div className={`alert-card ${isDangerous ? 'critical' : 'safe'}`}>
              {isDangerous ? <FiAlertTriangle className="alert-icon" /> : <FiActivity className="alert-icon" />}
              <div className="alert-text">
                <h4>{isDangerous ? 'Weather Warning' : 'Conditions Normal'}</h4>
                <p>
                  {isDangerous 
                    ? `Current ${weather.weather[0].main} conditions detected. Please stay alert in ${idCard.city}.` 
                    : `No active disaster threats detected for ${idCard?.city || 'your area'}. Stay safe!`}
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;