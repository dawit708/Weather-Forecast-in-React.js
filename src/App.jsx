import { useState } from 'react';
import axios from 'axios';
import WeatherDetails from './Components/WeatherDetails'; 
import SearchBar from './Components/SearchBar';
import WeatherCard from './Components/WeatherCard';
import './App.css'
function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "4f2735dff7f45b178fc92c75f84dc4c2";

  const handleSearch = async (city) => {
    try {
      setError(""); 
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
      
      const response = await axios.get(url);
      setWeatherData(response.data);
    } catch (err) {
      console.error(err);
      setError("City not found. Please try again.");
      setWeatherData(null);
    }
  };

  return (
    <div className="App">
      <h1>Weather Forecast</h1>
      <SearchBar onSearch={handleSearch} />
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <WeatherCard data={weatherData} />
      <WeatherDetails data={weatherData} />
    </div>
  );
}
export default App;