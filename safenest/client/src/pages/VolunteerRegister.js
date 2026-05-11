import React, { useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Added for redirect
import { FiUploadCloud, FiShield, FiCheckCircle } from 'react-icons/fi';
import './VolunteerRegister.css'; 

const VolunteerRegister = () => {
  const navigate = useNavigate(); // Initialize navigation
  const [formData, setFormData] = useState({ 
    fullName: '', 
    email: '', 
    phoneNumber: '', 
    city: '' 
  });
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [aadhaar, setAadhaar] = useState(null);
  const [loading, setLoading] = useState(false);

  const photoRef = useRef();
  const aadhaarRef = useRef();

  const skillsList = ["Medical Aid", "Search & Rescue", "Food Distribution", "Shelter Management"];

  const toggleSkill = (skill) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const handleFileChange = (e, setFile) => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      alert("File is too large! Please upload a file smaller than 5MB.");
      return;
    }
    setFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!photo || !aadhaar || selectedSkills.length === 0) {
      alert("Please upload both files and select at least one skill.");
      return;
    }

    setLoading(true);

    const data = new FormData();
    data.append('fullName', formData.fullName);
    data.append('email', formData.email);
    data.append('phoneNumber', formData.phoneNumber);
    data.append('city', formData.city); 
    // Pass as a string; our updated controller handles the JSON.parse
    data.append('helpAreas', JSON.stringify(selectedSkills)); 
    data.append('photo', photo); 
    data.append('aadhaarCard', aadhaar);

    try {
      const token = localStorage.getItem('safenest-token'); 
      if (!token) {
        alert("Session not found. Please log in again.");
        setLoading(false);
        return;
      }

      const config = {
        headers: { 
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}` 
        }
      };

      // Ensure the URL matches your backend route
      await axios.post('http://localhost:5000/api/volunteers/register', data, config);
      
      alert("Registration Successful! Welcome to the team.");
      navigate('/volunteers'); // Redirect to the volunteers list page
    } catch (err) {
      console.error("Upload Error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Registration failed. Ensure all fields are filled.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vol-register-page">
      <form className="vol-register-card glass" onSubmit={handleSubmit}>
        <h2>Volunteer <span className="gradient-text">Registration</span></h2>
        
        <div className="input-row">
          <input 
            type="text" placeholder="Full Name" required 
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
          />
          <input 
            type="email" placeholder="Email Address" required 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})} 
          />
        </div>

        <div className="input-row" style={{ marginTop: '15px' }}>
          <input 
            type="text" placeholder="Phone Number" required 
            style={{ flex: 1 }}
            value={formData.phoneNumber}
            onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})} 
          />
          <input 
            type="text" placeholder="Current City (e.g. Chennai)" required 
            style={{ flex: 1, marginLeft: '10px' }}
            value={formData.city}
            onChange={(e) => setFormData({...formData, city: e.target.value})} 
          />
        </div>

        <div className="upload-grid">
          <div className={`upload-tile ${photo ? 'file-selected' : ''}`} onClick={() => photoRef.current.click()}>
            <input 
              type="file" hidden ref={photoRef} 
              accept="image/*" 
              onChange={(e) => handleFileChange(e, setPhoto)} 
            />
            {photo ? <FiCheckCircle size={28} /> : <FiUploadCloud size={28} />}
            <p>{photo ? photo.name : "Passport Photo"}</p>
          </div>

          <div className={`upload-tile ${aadhaar ? 'file-selected' : ''}`} onClick={() => aadhaarRef.current.click()}>
            <input 
              type="file" hidden ref={aadhaarRef} 
              accept=".pdf,image/*" 
              onChange={(e) => handleFileChange(e, setAadhaar)} 
            />
            {aadhaar ? <FiCheckCircle size={28} /> : <FiShield size={28} />}
            <p>{aadhaar ? aadhaar.name : "Aadhaar Card"}</p>
          </div>
        </div>

        <p className="skills-label">Select your areas of expertise:</p>
        <div className="skills-container">
          {skillsList.map(skill => (
            <button 
              key={skill} type="button" 
              className={`skill-pill ${selectedSkills.includes(skill) ? 'is-active' : ''}`}
              onClick={() => toggleSkill(skill)}
            >
              {skill}
            </button>
          ))}
        </div>

        <button type="submit" className="complete-btn" disabled={loading}>
          {loading ? "Registering..." : "Complete Registration"}
        </button>
      </form>
    </div>
  );
};

export default VolunteerRegister;