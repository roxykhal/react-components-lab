import './WeatherForecast.css'
import WeatherIcon from './WeatherIcon.jsx';
import WeatherData from './WeatherData.jsx';

const WeatherForecast = ({day, conditions, time, img, imgAlt}) => {
    
return (
<div className="weather">
  
  <WeatherData {...{day, conditions, time}} />
  <WeatherIcon img={img} imgAlt={imgAlt} />
  
  
</div>
  )
}

export default WeatherForecast;