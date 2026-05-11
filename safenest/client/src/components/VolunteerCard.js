import React from 'react';
import { FiUser, FiPhone, FiMail, FiMapPin, FiClock, FiCheck } from 'react-icons/fi';
import './VolunteerCard.css';

const VolunteerCard = ({ volunteer, onSelect, selected = false }) => {
  return (
    <div className={`volunteer-card ${selected ? 'selected' : ''}`}>
      <div className="volunteer-header">
        <div className="volunteer-photo">
          {volunteer.photo ? (
            <img src={`[localhost](http://localhost:5000/${volunteer.photo})`} alt={volunteer.fullName} />
          ) : (
            <FiUser />
          )}
        </div>
        {volunteer.isVerified && (
          <span className="verified-badge" title="Verified Volunteer">
            <FiCheck />
          </span>
        )}
      </div>

      <div className="volunteer-body">
        <h3 className="volunteer-name">{volunteer.fullName}</h3>
        
        <div className="volunteer-info">
          <div className="info-item">
            <FiMapPin />
            <span>{volunteer.city}</span>
          </div>
          <div className="info-item">
            <FiClock />
            <span>{volunteer.availability}</span>
          </div>
        </div>

        <div className="help-areas">
          {volunteer.helpAreas?.slice(0, 3).map((area, index) => (
            <span key={index} className="area-tag">{area}</span>
          ))}
          {volunteer.helpAreas?.length > 3 && (
            <span className="area-tag more">+{volunteer.helpAreas.length - 3}</span>
          )}
        </div>

        <div className="volunteer-contact">
          <div className="contact-item">
            <FiPhone />
            <span>{volunteer.phoneNumber}</span>
          </div>
          <div className="contact-item">
            <FiMail />
            <span>{volunteer.email}</span>
          </div>
        </div>
      </div>

      {onSelect && (
        <button 
          className={`select-btn ${selected ? 'selected' : ''}`}
          onClick={() => onSelect(volunteer)}
        >
          {selected ? 'Selected' : 'Select Volunteer'}
        </button>
      )}
    </div>
  );
};

export default VolunteerCard;
