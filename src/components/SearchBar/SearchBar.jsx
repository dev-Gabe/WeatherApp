import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import './SearchBar.css'

function SearchBar({ onSearch, isLoading }) {
  const [inputValue, setInputValue] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef()

  // Lista de cidades populares para autocomplete
  const popularCities = [
    'São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Fortaleza',
    'Belo Horizonte', 'Manaus', 'Curitiba', 'Recife', 'Goiânia',
    'Belém', 'Porto Alegre', 'Guarulhos', 'Campinas', 'São Luís',
    'São Gonçalo', 'Maceió', 'Duque de Caxias', 'Natal', 'Teresina',
    'Campo Grande', 'Nova Iguaçu', 'São Bernardo do Campo', 'João Pessoa',
    'Santo André', 'Osasco', 'Jaboatão dos Guararapes', 'São José dos Campos',
    'Ribeirão Preto', 'Uberlândia', 'Contagem', 'Sorocaba', 'Aracaju',
    'Feira de Santana', 'Cuiabá', 'Joinville', 'Juiz de Fora', 'Londrina',
    'Aparecida de Goiânia', 'Niterói', 'Ananindeua', 'Porto Velho',
    'Serra', 'Caxias do Sul', 'Vila Velha', 'Florianópolis', 'Macapá',
    'Campos dos Goytacazes', 'Mauá', 'São João de Meriti', 'Canoas',
    'Carapicuíba', 'Montes Claros', 'Piracicaba', 'Cariacica', 'Olinda'
  ]

  useEffect(() => {
    if (inputValue.length > 1) {
      const filtered = popularCities.filter(city =>
        city.toLowerCase().includes(inputValue.toLowerCase())
      ).slice(0, 5)
      setSuggestions(filtered)
      setShowSuggestions(filtered.length > 0)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [inputValue])

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  const handleSearch = () => {
    if (inputValue.trim()) {
      onSearch(inputValue.trim())
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (city) => {
    setInputValue(city)
    setShowSuggestions(false)
    onSearch(city)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <motion.div 
      className="search-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="search-input-container">
        <motion.input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="Digite o nome da cidade"
          className="search-input"
          whileFocus={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        />
        
        <motion.button
          onClick={handleSearch}
          className="search-button"
          disabled={isLoading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          {isLoading ? (
            <motion.div
              className="loading-spinner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              ⟳
            </motion.div>
          ) : (
            '🔍'
          )}
        </motion.button>
      </div>

      {showSuggestions && (
        <motion.div
          className="suggestions-container"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {suggestions.map((city, index) => (
            <motion.div
              key={city}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(city)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              whileHover={{ backgroundColor: '#f0f8ff', x: 5 }}
            >
              📍 {city}
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}

export default SearchBar

