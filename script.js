const apiKey = "8e9f251c2aff93ff6577186db0a128d1"; // your API key
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const forecastContainer = document.querySelector(".forecast-cards");

async function checkWeather(city) {
  const response = await fetch(apiurl + city + `&appid=${apiKey}`);
  if (!response.ok) {
    alert("City not found");
    return;
  }
  const data = await response.json();
  console.log(data);

  document.querySelector(".City").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

  // change icon based on weather
  let mainWeather = data.weather[0].main;
  if (mainWeather === "Clouds") {
    weatherIcon.src = "images/clouds.png";
  } else if (mainWeather === "Clear") {
    weatherIcon.src = "images/clear.png";
  } else if (mainWeather === "Rain") {
    weatherIcon.src = "images/rain.png";
  } else if (mainWeather === "Drizzle") {
    weatherIcon.src = "images/drizzle.png";
  } else if (mainWeather === "Mist") {
    weatherIcon.src = "images/mist.png";
  } else if (mainWeather === "Snow") {
    weatherIcon.src = "images/snow.png";
  }

  changeBackground(mainWeather);

  // load forecast
  loadForecast(city);
}

function changeBackground(condition) {
  const body = document.body;
  if (condition === "Clear") {
    body.style.background = "linear-gradient(to right,#56CCF2,#2F80ED)";
  } else if (condition === "Rain") {
    body.style.background = "linear-gradient(to right,#4B79A1,#283E51)";
  } else if (condition === "Snow") {
    body.style.background = "linear-gradient(to right,#E0EAFc,#CFDEF3)";
  } else if (condition === "Clouds") {
    body.style.background = "linear-gradient(to right,#757F9A,#D7DDE8)";
  } else {
    body.style.background = "#00c6ff";
  }
}

async function loadForecast(city) {
  const response = await fetch(forecastUrl + city + `&appid=${apiKey}`);
  const data = await response.json();
  forecastContainer.innerHTML = "";

  // take next 3 forecasts
  for (let i = 0; i < 3; i++) {
    let forecast = data.list[i * 3]; // roughly every 3 hours
    let time = new Date(forecast.dt * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    let temp = Math.round(forecast.main.temp) + "°C";
    let desc = forecast.weather[0].main;

    let card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `<h4>${time}</h4>
                      <p>${temp}</p>
                      <small>${desc}</small>`;
    forecastContainer.appendChild(card);
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
