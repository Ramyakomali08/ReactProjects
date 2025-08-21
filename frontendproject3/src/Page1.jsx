import React, { Component } from 'react';
import './css/Page1.css';
import axios from 'axios';

export default class Page1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      city: '',
      weather: null
    };
  }

  handleChange = (e) => {
    this.setState({ city: e.target.value });
  };

  getWeather = () => {
    const apiKey = '4b0d89b4989b229edcc80b873a1f8af7'; // Replace with your OpenWeatherMap API key
    const { city } = this.state;
    
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      .then((res) => {
        this.setState({ weather: res.data });
      })
      .catch((err) => {
        console.error("Error fetching weather data:", err);
        alert("City not found or API error");
      });
  };

  render() {
    const { weather } = this.state;
    return (
      <div>
        <h1>Weather App</h1>
        <input
          type="text"
          placeholder="Enter city"
          onChange={this.handleChange}
        />
        <button onClick={this.getWeather}>Get Weather</button>

        {weather && (
          <div>
            <h2>{weather.name}</h2>
            <p>Temperature: {weather.main.temp} °C</p>
            <p>{weather.weather[0].description}</p>
          </div>
        )}
      </div>
    );
  }
}
