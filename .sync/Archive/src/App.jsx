import { useState, useRef} from 'react'
import axios from "axios"
import './App.css'
import WheaterInfos from './components/WheaterInfos/WheaterInfos.jsx'


function App() {
  const [Weather, setWheater] = useState({})
  const inputRef = useRef() 

  // Função para procurar cidade baseada na api OpenWheater
  async function SearchCity(){
    const city = inputRef.current.value
    const WheaterAPIkey = "81bd9f3cdbf03641ce954c3fd6618580"
    const WheaterAPIurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WheaterAPIkey}&lang=pt_br&units=metric`

    //acessar o servidor do OpenWheater
    const apiWheaterInfo = await axios.get(WheaterAPIurl)
    setWheater(apiWheaterInfo.data)

  }

  return (
      <div>
        <h1>
          Wheater App - By Gabriel Rocha
        </h1>
        <input ref={inputRef} type='text' placeholder='Digite o nome da cidade'/>
        <button onClick={SearchCity}>Buscar</button>

        <WheaterInfos WeatherRT={Weather}/>
      </div>
  )
}

export default App
