
import { useState, useRef, useEffect } from 'react'
import axios from "axios"
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import './App.css'
import './index.css'
import WheaterInfos from './components/WheaterInfos/WheaterInfos.jsx'
import SearchBar from './components/SearchBar/SearchBar.jsx'
import Footer from './components/Footer/Footer.jsx'


function App() {
  const [Weather, setWheater] = useState({})
  const [forecast, setForecast] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  
  // Parallax effect
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -50])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])
  const y3 = useTransform(scrollY, [0, 300], [0, -150])

  // Função para procurar cidade baseada na api OpenWheater
  async function SearchCity(city){
    setIsLoading(true)
    const WheaterAPIkey = "81bd9f3cdbf03641ce954c3fd6618580"
    const WheaterAPIurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WheaterAPIkey}&lang=pt_br&units=metric`
    const ForecastAPIurl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${WheaterAPIkey}&lang=pt_br&units=metric`

    try {
      //acessar o servidor do OpenWheater
      const [weatherResponse, forecastResponse] = await Promise.all([
        axios.get(WheaterAPIurl),
        axios.get(ForecastAPIurl)
      ])
      
      setWheater(weatherResponse.data)
      
      // Processar dados de previsão para os próximos 5 dias
      const dailyForecast = processForecastData(forecastResponse.data.list)
      setForecast(dailyForecast)
    } catch (error) {
      console.error('Erro ao buscar dados do clima:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Função para processar dados de previsão e obter um por dia
  function processForecastData(forecastList) {
    const dailyData = {}
    
    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString()
      if (!dailyData[date]) {
        dailyData[date] = item
      }
    })
    
    return Object.values(dailyData).slice(0, 5)
  }

  return (
    <div className="app-container">
      {/* Parallax Background Layers */}
      <motion.div 
        className="parallax-layer parallax-layer-1"
        style={{ y: y1 }}
      />
      <motion.div 
        className="parallax-layer parallax-layer-2"
        style={{ y: y2 }}
      />
      <motion.div 
        className="parallax-layer parallax-layer-3"
        style={{ y: y3 }}
      />
      
      <motion.div 
        className="main-content"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Weather App - By Gabriel Rocha
        </motion.h1>
        
        <SearchBar onSearch={SearchCity} isLoading={isLoading} />

        <AnimatePresence mode="wait">
          {Weather.name && (
            <motion.div
              key="weather-info"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <WheaterInfos WeatherRT={Weather} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {forecast.length > 0 && (
            <motion.div
              className="forecast-container"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3>Previsão para os próximos 5 dias</h3>
              <div className="forecast-grid">
                {forecast.map((day, index) => (
                  <motion.div
                    key={index}
                    className="forecast-item"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <p className="forecast-date">
                      {new Date(day.dt * 1000).toLocaleDateString('pt-BR', { 
                        weekday: 'short', 
                        day: 'numeric', 
                        month: 'short' 
                      })}
                    </p>
                    <img 
                      src={`/gifs/${day.weather[0].icon}.svg`} 
                      alt={day.weather[0].description}
                      className="forecast-icon"
                    />
                    <p className="forecast-temp">{Math.round(day.main.temp)}°C</p>
                    <p className="forecast-desc">{day.weather[0].description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      
      <Footer />
    </div>
  )
}

export default App
