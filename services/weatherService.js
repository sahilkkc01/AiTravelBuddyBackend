// services/weatherService.js
const axios = require("axios");
require("dotenv").config();

const OPENWEATHER_KEY = process.env.OPENWEATHER_API_KEY;

async function fetchCityWeatherForecast(city) {
  try {
    // Free-tier safe endpoint (no "onecall")
    const res = await axios.get("https://api.openweathermap.org/data/2.5/forecast", {
      params: {
        q: city,
        units: "metric",
        cnt: 3, // only next 3 forecasts
        appid: OPENWEATHER_KEY,
      },
    });
console.log("Weather data fetched for", city);
console.log(res.data);
    return { forecast: res.data };
  } catch (err) {
    console.warn("Weather fetch error:", err.response?.data || err.message);
    return { forecast: { list: [] }, error: "Weather API unavailable" };
  }
}

module.exports = { fetchCityWeatherForecast };
