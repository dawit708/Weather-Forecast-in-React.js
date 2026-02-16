
import { Eye, Gauge, Compass, MapPin } from 'lucide-react';
import './WeatherDetails.css';
const WeatherDetails = ({ data }) => {
  if (!data) return null;
  const { main, wind, visibility, sys } = data;

  return (
    <div className="details-grid">
      <div className="detail-box">
        <Eye className="detail-icon" size={24} />
        <p className="label">Visibility</p>
        <p className="value">{visibility / 1000} km</p>
      </div>
      <div className="detail-box">
        <Gauge className="detail-icon" size={24} />
        <p className="label">Pressure</p>
        <p className="value">{main.pressure} hPa</p>
      </div>
      <div className="detail-box">
        <Compass className="detail-icon" size={24} />
        <p className="label">Wind Direction</p>
        <p className="value">{wind.deg}°</p>
      </div>
      <div className="detail-box">
        <MapPin className="detail-icon" size={24} />
        <p className="label">Country</p>
        <p className="value">{sys.country}</p>
      </div>
    </div>
  );
};

export default WeatherDetails;