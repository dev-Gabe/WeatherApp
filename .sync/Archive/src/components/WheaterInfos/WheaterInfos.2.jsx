function WheaterInfos({ WeatherRT }) {
  if (!WeatherRT || !WeatherRT.weather) return null;

  const icon = WeatherRT.weather[0].icon; // exemplo: "01d"

  console.log("Icon retornado pela API:", icon);

  return (
    <div>
      <h2>{WeatherRT.name}</h2>

      {/*Pega o gif lá na pasta public, na pasta root do projeto*/}
      
      <img 
      src={`/gifs/${icon}.gif`} alt="Clima animado" style={{ width: "100px", height: "100px" }} 
      />
    </div>
  );
}

export default WheaterInfos;
