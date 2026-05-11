import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import Navbar from '../components/Navbar';
import { FiUser, FiPhone, FiMail, FiMapPin, FiHeart, FiAlertCircle, FiArrowRight, FiSkipForward } from 'react-icons/fi';
import './IDCardForm.css';

const IDCardForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    emergencyContact: '',
    email: '',
    city: '',
    height: '',
    weight: '',
    bloodGroup: '',
    medicalConditions: '',
    allergies: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await userAPI.createIDCard(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create ID Card');
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <div className="idcard-form-page">
      <Navbar />
      
      <div className="idcard-form-container">
        <div className="form-header">
          <div className="form-icon">
            <svg viewBox="0 0 60 60" fill="none" xmlns="[w3.org](http://www.w3.org/2000/svg)">
              <rect width="60" height="60" rx="15" fill="url(#cardGradient)" />
              <path d="M30 15L42 35H18L30 15Z" fill="white" />
              <rect x="22" y="38" width="16" height="8" rx="2" fill="white" />
              <circle cx="30" cy="26" r="5" fill="url(#cardGradient)" />
              <defs>
                <linearGradient id="cardGradient" x1="0" y1="0" x2="60" y2="60">
                  <stop stopColor="#4a9eca" />
                  <stop offset="1" stopColor="#68b984" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1>DISASTER DIGITAL IDENTITY CARD</h1>
          <p className="form-description">
            Create your digital identity card to help emergency responders quickly access your 
            vital information during disasters. This card stores your medical details, emergency 
            contacts, and identification data for faster response times and better care.
          </p>
          <button className="skip-btn" onClick={handleSkip}>
            <FiSkipForward /> Skip for now
          </button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit} className="idcard-form">
          <div className="form-section">
            <h3><FiUser /> Personal Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Height (cm) *</label>
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  placeholder="e.g., 170"
                  required
                  min="50"
                  max="300"
                />
              </div>
              <div className="form-group">
                <label>Weight (kg) *</label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="e.g., 65"
                  required
                  min="10"
                  max="500"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3><FiPhone /> Contact Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                />
              </div>
              <div className="form-group">
                <label>Emergency Contact *</label>
                <input
                  type="tel"
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  placeholder="Emergency contact number"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                />
              </div>
              <div className="form-group">
                <label><FiMapPin /> City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3><FiHeart /> Medical Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Blood Group *</label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select blood group</option>
                  {bloodGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group full-width">
              <label><FiHeart /> Medical Conditions (if any)</label>
              <textarea
                name="medicalConditions"
                value={formData.medicalConditions}
                onChange={handleChange}
                placeholder="List any medical conditions (e.g., diabetes, heart condition, asthma)"
                rows="3"
              />
            </div>
            <div className="form-group full-width">
              <label><FiAlertCircle /> Allergies (if any)</label>
              <textarea
                name="allergies"
                value={formData.allergies}
                onChange={handleChange}
                placeholder="List any allergies (e.g., penicillin, peanuts, latex)"
                rows="3"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={handleSkip}>
              Skip for now
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? (
                <span className="loading-spinner"></span>
              ) : (
                <>
                  Create ID Card <FiArrowRight />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IDCardForm;
