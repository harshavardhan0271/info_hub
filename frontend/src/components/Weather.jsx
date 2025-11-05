import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [city, setCity] = useState('Hyderabad');

  const fetchWeather = async (cityName = city) => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get(`/api/weather?city=${cityName}`);
      
      if (response.data.success) {
        setWeather(response.data.data);
      } else {
        setError('Failed to fetch weather data');
      }
    } catch (err) {
      setError('Error fetching weather data. Please try again.');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const cityName = formData.get('city');
    if (cityName.trim()) {
      setCity(cityName.trim());
      fetchWeather(cityName.trim());
    }
  };

  if (loading) return <div className="loading">⏳ Loading weather data...</div>;
  if (error) return <div className="error">❌ {error}</div>;

  return (
    <div className="component">
      <div className="weather-card">
        <h2>🌤️ Weather Information</h2>
        
        <form onSubmit={handleSearch} className="search-box">
          <input
            type="text"
            name="city"
            placeholder="Enter city name..."
            defaultValue={city}
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </form>

        {weather && (
          <>
            <div className="weather-main">
              <h3>{weather.city}</h3>
              <div className="temperature">{weather.temperature}°C</div>
              <div className="weather-description">{weather.description}</div>
            </div>

            <div className="weather-info">
              <div className="weather-item">
                <div>💧 Humidity</div>
                <div className="weather-value">{weather.humidity}%</div>
              </div>
              <div className="weather-item">
                <div>💨 Wind Speed</div>
                <div className="weather-value">{weather.windSpeed} km/h</div>
              </div>
              <div className="weather-item">
                <div>🏙️ Condition</div>
                <div className="weather-value">{weather.description}</div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Weather;