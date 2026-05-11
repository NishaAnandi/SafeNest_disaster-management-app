import React from 'react';
import { FiCloud, FiSun, FiCloudRain, FiCloudSnow, FiWind, FiDroplet } from 'react-icons/fi';
import './WeatherCard.css';

const WeatherCard = ({ data, type = 'current' }) => {
  const getWeatherIcon = (iconCode) => {
    if (!iconCode) return <FiCloud />;
    
    if (iconCode.includes('01')) return <FiSun />;
    if (iconCode.includes('02') || iconCode.includes('03') || iconCode.includes('04')) return <FiCloud />;
    if (iconCode.includes('09') || iconCode.includes('10')) return <FiCloudRain />;
    if (iconCode.includes('13')) return <FiCloudSnow />;
    return <FiCloud />;
  };

  if (type === 'current') {
    return (
      <div className="weather-card current">
        <div className="weather-header">
          <div className="weather-icon large">
            {getWeatherIcon(data?.icon)}
          </div>
          <div className="weather-temp">
            <span className="temp-value">{data?.temp || '--'}</span>
            <span className="temp-unit">°C</span>
          </div>
        </div>
        <div className="weather-info">
          <h3 className="weather-city">{data?.city || 'Loading...'}</h3>
          <p className="weather-desc">{data?.description || 'Fetching weather...'}</p>
        </div>
        <div className="weather-details">
          <div className="detail-item">
            <FiDroplet />
            <span>{data?.humidity || '--'}% Humidity</span>
          </div>
          <div className="detail-item">
            <FiWind />
            <span>{data?.wind || '10'} km/h Wind</span>
          </div>
        </div>
      </div>
    );
  }

  // Forecast card
  return (
    <div className="weather-card forecast">
      <span className="forecast-day">{data?.day}</span>
      <div className="weather-icon small">
        {getWeatherIcon(data?.icon)}
      </div>
      <span className="forecast-temp">{data?.temp}°</span>
      <span className="forecast-desc">{data?.description}</span>
    </div>
  );
};

export default WeatherCard;
