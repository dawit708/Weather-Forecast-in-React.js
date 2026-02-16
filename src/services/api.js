import axios from 'axios';
const weatherClient = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5/',
  params: {
    appid: '4f2735dff7f45b178fc92c75f84dc4c2', 
    units: 'metric' 
  }
});

export const getWeatherData = async (city) => {
  try {
    const response = await weatherClient.get('weather', {
      params: { q: city }
    });
    return response.data; 
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
};