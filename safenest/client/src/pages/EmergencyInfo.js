import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './EmergencyInfo.css';

const infoContent = {
  "emergency-guidelines": {
    title: "Emergency Guidelines",
    description: "Crucial steps to take during the first moments of a disaster.",
    steps: ["Stay calm and assess your surroundings.", "Alert local authorities via emergency numbers.", "Evacuate if instructed by officials."]
  },
  "disaster-preparedness": {
    title: "Disaster Preparedness",
    description: "How to prepare before an emergency occurs.",
    steps: ["Create a 72-hour emergency kit.", "Establish a family communication plan.", "Know your local evacuation routes."]
  },
  "first-aid-tips": {
    title: "First Aid Tips",
    description: "Basic medical responses for common injuries.",
    steps: ["Cuts: Apply pressure with a clean cloth.", "Burns: Cool with running water for 20 mins.", "Choking: Perform the Heimlich maneuver."]
  },
  "safety-protocols": {
    title: "Safety Protocols",
    description: "Standard operating procedures for maximum safety.",
    steps: ["Fire: Stop, Drop, and Roll.", "Earthquake: Drop, Cover, and Hold on.", "Flood: Move to higher ground immediately."]
  },
  "faq": {
    title: "Frequently Asked Questions",
    description: "Common questions about SafeNEST.",
    steps: ["How do I volunteer? Register via the Dashboard.", "Is my data secure? Yes, all ID data is encrypted.", "How do I ask or donate resources? Contact available volunteers."]
  }
};

const EmergencyInfo = () => {
  const { type } = useParams();
  const data = infoContent[type];

  if (!data) return <div className="loading-screen">Information not found.</div>;

  return (
    <div className="info-page">
      <Navbar />
      <div className="info-hero">
        <div className="info-container glass">
          <h1>{data.title}</h1>
          <p className="subtitle">{data.description}</p>
          <div className="steps-list">
            {data.steps.map((step, index) => (
              <div key={index} className="step-card">
                <span className="step-num">{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <Link to="/dashboard" className="back-btn">Back to Dashboard</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EmergencyInfo;