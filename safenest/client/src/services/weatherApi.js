const WEATHER_API_KEY = 'YOUR_API_KEY'; // Get free API key from openweathermap.org
const BASE_URL = '[api.openweathermap.org](https://api.openweathermap.org/data/2.5)';

// Mock data for demonstration (replace with real API calls when you have a key)
const mockWeatherData = {
  current: {
    temp: 28,
    humidity: 65,
    description: 'Partly Cloudy',
    icon: '02d',
    city: 'Mumbai'
  },
  forecast: [
    { day: 'Mon', temp: 29, icon: '01d', description: 'Sunny' },
    { day: 'Tue', temp: 27, icon: '03d', description: 'Cloudy' },
    { day: 'Wed', temp: 26, icon: '10d', description: 'Light Rain' },
    { day: 'Thu', temp: 28, icon: '02d', description: 'Partly Cloudy' },
    { day: 'Fri', temp: 30, icon: '01d', description: 'Sunny' }
  ],
  alerts: [
    {
      id: 1,
      type: 'Heavy Rain Warning',
      severity: 'High',
      location: 'Mumbai Metropolitan Region',
      description: 'Heavy rainfall expected in the next 48 hours. Possible waterlogging in low-lying areas.',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'Cyclone Watch',
      severity: 'Critical',
      location: 'Arabian Sea Coast',
      description: 'Cyclonic storm developing in Arabian Sea. Coastal areas advised to stay alert.',
      time: '5 hours ago'
    },
    {
      id: 3,
      type: 'Heat Wave Advisory',
      severity: 'Medium',
      location: 'Central India',
      description: 'Temperature expected to rise above 42°C. Stay hydrated and avoid outdoor activities.',
      time: '1 day ago'
    }
  ]
};

const globalDisasters = [
  {
    id: 1,
    type: 'Earthquake',
    location: 'Turkey',
    magnitude: '5.2',
    time: '3 hours ago',
    severity: 'Medium'
  },
  {
    id: 2,
    type: 'Flood',
    location: 'Bangladesh',
    affected: '50,000+ people',
    time: '12 hours ago',
    severity: 'High'
  },
  {
    id: 3,
    type: 'Wildfire',
    location: 'California, USA',
    area: '10,000 acres',
    time: '1 day ago',
    severity: 'Critical'
  },
  {
    id: 4,
    type: 'Typhoon',
    location: 'Philippines',
    windSpeed: '150 km/h',
    time: '2 days ago',
    severity: 'High'
  },
  {
    id: 5,
    type: 'Drought',
    location: 'East Africa',
    affected: '2M+ people',
    time: '1 week ago',
    severity: 'Critical'
  }
];

export const getWeatherByCity = async (city) => {
  // If you have an API key, uncomment this:
  // try {
  //   const response = await fetch(`${BASE_URL}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`);
  //   const data = await response.json();
  //   return {
  //     temp: Math.round(data.main.temp),
  //     humidity: data.main.humidity,
  //     description: data.weather[0].description,
  //     icon: data.weather[0].icon,
  //     city: data.name
  //   };
  // } catch (error) {
  //   console.error('Weather API Error:', error);
  //   return mockWeatherData.current;
  // }
  
  // Return mock data for now
  return { ...mockWeatherData.current, city: city || 'Mumbai' };
};

export const getWeatherForecast = async (city) => {
  return mockWeatherData.forecast;
};

export const getWeatherAlerts = async (city) => {
  return mockWeatherData.alerts;
};

export const getGlobalDisasters = () => {
  return globalDisasters;
};

export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          reject(error);
        }
      );
    } else {
      reject(new Error('Geolocation not supported'));
    }
  });
};
