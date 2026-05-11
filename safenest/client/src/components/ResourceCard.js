import React from 'react';
import { FiPackage, FiMapPin, FiClock, FiAlertTriangle } from 'react-icons/fi';
import './ResourceCard.css';

const ResourceCard = ({ resource, onFulfill, showFulfill = false }) => {
  const getUrgencyClass = (urgency) => {
    switch (urgency) {
      case 'Critical': return 'critical';
      case 'High': return 'high';
      case 'Medium': return 'medium';
      default: return 'low';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Fulfilled': return 'fulfilled';
      case 'In Progress': return 'in-progress';
      case 'Cancelled': return 'cancelled';
      default: return 'pending';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="resource-card">
      <div className="resource-header">
        <div className={`resource-type ${resource.type.toLowerCase().replace(' ', '-')}`}>
          <FiPackage />
          <span>{resource.type}</span>
        </div>
        <span className={`urgency-badge ${getUrgencyClass(resource.urgency)}`}>
          <FiAlertTriangle />
          {resource.urgency}
        </span>
      </div>

      <div className="resource-body">
        <p className="resource-description">{resource.description}</p>
        <div className="resource-quantity">
          <span>Quantity Needed:</span>
          <strong>{resource.quantity}</strong>
        </div>
      </div>

      <div className="resource-footer">
        <div className="resource-meta">
          <div className="meta-item">
            <FiMapPin />
            <span>{resource.location}</span>
          </div>
          <div className="meta-item">
            <FiClock />
            <span>{formatDate(resource.createdAt)}</span>
          </div>
        </div>
        
        <div className="resource-actions">
          <span className={`status-badge ${getStatusClass(resource.status)}`}>
            {resource.status}
          </span>
          {showFulfill && resource.status === 'Pending' && (
            <button 
              className="fulfill-btn"
              onClick={() => onFulfill(resource._id)}
            >
              I Can Help
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
