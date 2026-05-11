import React, { useState, useEffect } from 'react';
import { volunteerAPI } from '../services/api';
import Navbar from '../components/Navbar';
import { FiPhone, FiCheckCircle, FiMapPin } from 'react-icons/fi';
import './NeedVolunteer.css';

const NeedVolunteer = () => {
  const [volunteers, setVolunteers] = useState([]);

  useEffect(() => {
    const fetchVolunteers = async () => {
      try {
        const res = await volunteerAPI.getAll();
        // Ensure we are setting an array even if the response is unexpected
        setVolunteers(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching volunteers:", err);
      }
    };
    fetchVolunteers();
  }, []);

  return (
    <div className="need-vol-page">
      <Navbar />
      <div className="vol-list-container">
        <h2>Available <span className="gradient-text">Volunteers</span></h2>
        <div className="vol-list-grid">
          {volunteers.length > 0 ? (
            volunteers.map(v => {
              // SAFETY FIX: If skills is a stringified JSON array from the backend, parse it
              const skillsArray = typeof v.helpAreas === 'string' ? JSON.parse(v.helpAreas) : v.helpAreas;

              return (
                <div key={v._id} className="vol-card glass">
                  <div 
                    className="vol-pfp" 
                    style={{ 
                      backgroundImage: `url(http://localhost:5000/${v.photo})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    {!v.photo && <div className="pfp-placeholder">User</div>}
                  </div>
                  
                  <div className="vol-details">
                    <div className="vol-header">
                      <h4>{v.fullName} <FiCheckCircle className="verified-icon" /></h4>
                      <span className={`status-indicator ${v.isAvailable ? 'online' : 'offline'}`}>
                        {v.isAvailable ? "Available" : "Busy"}
                      </span>
                    </div>

                    <p className="vol-loc"><FiMapPin /> {v.city}</p>
                    
                    {/* AREA OF EXPERTISE SECTION */}
                    <div className="vol-areas">
                      {v.helpAreas && v.helpAreas.length > 0 ? (
                        v.helpAreas.map((area, index) => (
                          <span key={index} className="skill-badge">{area}</span>
                        ))
                      ) : (
                        <span className="skill-badge-empty">General Assistance</span>
                      )}
                    </div>
                    
                    <div className="vol-contact-box">
                      <FiPhone className="phone-icon-green" />
                      <a href={`tel:${v.phoneNumber}`} className="phone-link-text">
                        {v.phoneNumber || "No contact provided"}
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="no-volunteers">No volunteers found in this area.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NeedVolunteer;