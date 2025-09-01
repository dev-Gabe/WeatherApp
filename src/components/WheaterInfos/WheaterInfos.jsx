import { motion } from 'framer-motion'
import './WheaterInfos.css'

function WheaterInfos({ WeatherRT }) {
  if (!WeatherRT || !WeatherRT.weather) return null;

  const icon = WeatherRT.weather[0].icon;

  return (
    <motion.div 
      className="weather-info-container"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h2 
        className="city-name"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {WeatherRT.name}
      </motion.h2>

      <motion.div 
        className="main-weather-info"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.img 
          src={`/gifs/${icon}.svg`} 
          alt={WeatherRT.weather[0].description}
          className="weather-icon"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
        
        <motion.p 
          className="temperature"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          {Math.round(WeatherRT.main.temp)}°C
        </motion.p>
      </motion.div>
      
      <motion.p 
        className="weather-description"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        {WeatherRT.weather[0].description}
      </motion.p>
      
      <motion.div 
        className="weather-details"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <motion.div 
          className="detail-item"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <span className="detail-icon">🌡️</span>
          <span>Sensação térmica: {Math.round(WeatherRT.main.feels_like)}°C</span>
        </motion.div>
        
        <motion.div 
          className="detail-item"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <span className="detail-icon">💧</span>
          <span>Umidade: {WeatherRT.main.humidity}%</span>
        </motion.div>
        
        <motion.div 
          className="detail-item"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <span className="detail-icon">📊</span>
          <span>Pressão: {WeatherRT.main.pressure} hPA</span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default WheaterInfos;
