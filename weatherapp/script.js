// ===============================
// INSERT YOUR API KEY HERE
// ===============================
const API_KEY = "4563562d80398fb9bc58a47abdee8b79";

// DOM Elements
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const errorMsg = document.getElementById("error");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const weatherIcon = document.getElementById("weatherIcon");
const forecastDiv = document.getElementById("forecast");
const themeSelect = document.getElementById("themeSelect");

// ===============================
// MAP SETUP
// ===============================
let map = L.map("map").setView([14.5995, 120.9842], 6); // Default: Philippines
let marker;
let tileLayer;

function setMapTiles(theme) {
  if (tileLayer) map.removeLayer(tileLayer);

  tileLayer = L.tileLayer(
    theme === "night"
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    { attribution: "© OpenStreetMap" }
  ).addTo(map);
}

// Initialize map tiles
setMapTiles("day");

// ===============================
// CLICK MAP TO PIN LOCATION
// ===============================
map.on("click", (e) => {
  const { lat, lng } = e.latlng;

  if (marker) marker.setLatLng([lat, lng]);
  else marker = L.marker([lat, lng]).addTo(map);

  marker.bindPopup("📍 Selected Location").openPopup();

  // Fetch weather and forecast by coordinates
  getWeatherByCoords(lat, lng);
  getForecastByCoords(lat, lng);
});

// ===============================
// SEARCH FUNCTIONALITY
// ===============================
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
    getForecast(city);
  }
});

// ===============================
// WEATHER FUNCTIONS
// ===============================
function getWeather(city) {
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  )
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) return showError("City not found");

      updateWeatherUI(data);
      moveMap(data.coord.lat, data.coord.lon, data.name);
      applyTheme(themeSelect.value, data.dt, data.timezone);
    })
    .catch(() => showError("Error fetching data"));
}

function getWeatherByCoords(lat, lon) {
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  )
    .then(res => res.json())
    .then(data => {
      updateWeatherUI(data);
      applyTheme(themeSelect.value, data.dt, data.timezone);
    });
}

function updateWeatherUI(data) {
  errorMsg.textContent = "";
  cityName.textContent = data.name;
  temperature.textContent = `🌡️ ${Math.round(data.main.temp)}°C`;
  humidity.textContent = `💧 Humidity: ${data.main.humidity}%`;
  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

// ===============================
// FORECAST FUNCTIONS
// ===============================
function getForecast(city) {
  fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
  )
    .then(res => res.json())
    .then(data => renderForecast(data.list));
}

function getForecastByCoords(lat, lon) {
  fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  )
    .then(res => res.json())
    .then(data => renderForecast(data.list));
}

function renderForecast(list) {
  forecastDiv.innerHTML = "";
  for (let i = 0; i < list.length; i += 8) {
    const day = list[i];
    forecastDiv.innerHTML += `
      <div class="forecast-card">
        <div>${new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: "short" })}</div>
        <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
        <div>${Math.round(day.main.temp)}°C</div>
      </div>`;
  }
}

// ===============================
// THEME FUNCTION
// ===============================
function applyTheme(mode, dt, timezone) {
  let finalTheme = mode;

  if (mode === "auto" && dt && timezone) {
    const hour = new Date((dt + timezone) * 1000).getUTCHours();
    finalTheme = hour >= 6 && hour < 18 ? "day" : "night";
  }

  document.body.classList.remove("day", "night");
  document.body.classList.add(finalTheme);
  setMapTiles(finalTheme);
}

themeSelect.addEventListener("change", () => {
  applyTheme(themeSelect.value);
});

// ===============================
// MOVE MAP FUNCTION
// ===============================
function moveMap(lat, lon, name) {
  map.flyTo([lat, lon], 11);
  if (marker) marker.setLatLng([lat, lon]);
  else marker = L.marker([lat, lon]).addTo(map);

  marker.bindPopup(`📍 ${name}`).openPopup();
}

// ===============================
// ERROR
// ===============================
function showError(msg) {
  errorMsg.textContent = msg;
  forecastDiv.innerHTML = "";
}
