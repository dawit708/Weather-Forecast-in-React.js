
import './WeatherCard.css';
import { formatTime, capitalizeWords, msToKmh } from '../utils/helpers';

const WeatherCard = ({ data }) => {
  if (!data) return null;
  const { name, main, weather, wind, dt } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;

  return (
    <div className="weather-card">
      <div className="card-header">
        <span className="last-updated">Last updated: {formatTime(dt)}</span>
        <h2>{name}</h2>
        <p className="description">{capitalizeWords(weather[0].description)}</p>
      </div>

      <div className="card-body">
        <img 
            src={iconUrl} 
            alt={weather[0].description} 
            className="weather-icon" 
        />
        <div className="temp-container">
            <h1 className="temp">{Math.round(main.temp)}°C</h1>
        </div>
      </div>

      <div className="card-footer">
        <div className="info-item">
          <span className="label">Feels Like</span>
          <span className="value">{Math.round(main.feels_like)}°C</span>
        </div>
        
        <div className="info-item">
          <span className="label">Humidity</span>
          <span className="value">{main.humidity}%</span>
        </div>
        
        <div className="info-item">
          <span className="label">Wind Speed</span>
          <span className="value">{msToKmh(wind.speed)} km/h</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;