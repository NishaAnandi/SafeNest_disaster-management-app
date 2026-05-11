import React from 'react';
import { FiUser, FiPhone, FiMail, FiHeart, FiAlertCircle, FiDroplet } from 'react-icons/fi';
import './IDCard.css';

const IDCard = ({ data, onEdit }) => {
  if (!data) {
    return (
      <div className="id-card empty">
        <div className="empty-content">
          <div className="empty-icon">
            <FiUser />
          </div>
          <h3>No ID Card Found</h3>
          <p>Create your Disaster Digital Identity Card for quick identification during emergencies.</p>
          <button onClick={onEdit} className="create-btn">
            Create ID Card
          </button>
        </div>
      </div>
    );
  }

  // Helper to check if a value is actually a medical condition/allergy and not just "None"
  const hasCondition = (val) => val && val.toLowerCase() !== 'none' && val.trim() !== '';

  return (
    <div className="id-card">
      <div className="id-card-header">
        <div className="id-card-logo">
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="18" fill="url(#gradient3)" />
            <path d="M20 8L28 24H12L20 8Z" fill="white" />
            <path d="M14 26H26V30H14V26Z" fill="white" />
            <defs>
              <linearGradient id="gradient3" x1="0" y1="0" x2="40" y2="40">
                <stop stopColor="#4a9eca" />
                <stop offset="1" stopColor="#68b984" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="id-card-title">
          <h3>DISASTER DIGITAL IDENTITY CARD</h3>
          <span className="card-number">{data.cardNumber}</span>
        </div>
      </div>

      <div className="id-card-body">
        <div className="id-card-photo">
          <FiUser />
        </div>
        
        <div className="id-card-info">
          <div className="info-name">
            <h2>{data.firstName} {data.lastName}</h2>
          </div>
          
          <div className="info-grid">
            <div className="info-item">
              <FiPhone />
              <div>
                <span className="label">Phone</span>
                <span className="value">{data.phoneNumber}</span>
              </div>
            </div>
            
            <div className="info-item">
              <FiPhone />
              <div>
                <span className="label">Emergency Contact</span>
                <span className="value">{data.emergencyContact}</span>
              </div>
            </div>
            
            <div className="info-item">
              <FiMail />
              <div>
                <span className="label">Email</span>
                <span className="value">{data.email}</span>
              </div>
            </div>
            
            <div className="info-item">
              <FiDroplet />
              <div>
                <span className="label">Blood Group</span>
                <span className="value blood">{data.bloodGroup}</span>
              </div>
            </div>
          </div>

          <div className="info-row">
            <div className="info-box">
              <span className="label">Height</span>
              <span className="value">{data.height} cm</span>
            </div>
            <div className="info-box">
              <span className="label">Weight</span>
              <span className="value">{data.weight} kg</span>
            </div>
            <div className="info-box">
              <span className="label">City</span>
              <span className="value">{data.city}</span>
            </div>
          </div>

          {/* Medical Section */}
          <div className={`info-alert ${hasCondition(data.medicalConditions) ? 'has-condition' : ''}`}>
            <FiHeart />
            <div>
              <span className="label">Medical</span>
              <span className="value">{data.medicalConditions || 'None'}</span>
            </div>
          </div>

          {/* Allergy Section - Updated logic to ensure 'Peanut' triggers the alert */}
          <div className={`info-alert warning ${hasCondition(data.allergies) ? 'has-allergy' : ''}`}>
            <FiAlertCircle />
            <div>
              <span className="label">Allergies</span>
              <span className="value">{data.allergies || 'None'}</span>
            </div>
          </div>
        </div>
      </div>

      <button onClick={onEdit} className="edit-btn">
        Edit Information
      </button>
    </div>
  );
};

export default IDCard;