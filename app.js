// Configuration
const CONFIG = {
    // Replace with your own API key from https://openweathermap.org/api
    API_KEY: 'YOUR_API_KEY_HERE',
    BASE_URL: 'https://api.openweathermap.org/data/2.5',
    DEFAULT_CITY: 'London',
    UNIT: 'metric' // metric for Celsius, imperial for Fahrenheit
};

// DOM Elements
const elements = {
    cityInput: document.getElementById('cityInput'),
    searchBtn: document.getElementById('searchBtn'),
    locationBtn: document.getElementById('locationBtn'),
    currentWeather: document.getElementById('currentWeather'),
    hourlyForecast: document.getElementById('hourlyForecast'),
    dailyForecast: document.getElementById('dailyForecast'),
    hourlyContainer: document.getElementById('hourlyContainer'),
    dailyContainer: document.getElementById('dailyContainer'),
    errorMessage: document.getElementById('errorMessage'),
    lastUpdated: document.getElementById('lastUpdated'),
    // Detail cards
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('windSpeed'),
    visibility: document.getElementById('visibility'),
    pressure: document.getElementById('pressure'),
    feelsLike: document.getElementById('feelsLike'),
    uvIndex: document.getElementById('uvIndex')
};

// Weather icon mapping
const weatherIcons = {
    '01d': '☀️',
    '01n': '🌙',
    '02d': '⛅',
    '02n': '☁️',
    '03d': '☁️',
    '03n': '☁️',
    '04d': '☁️',
    '04n': '☁️',
    '09d': '🌧️',
    '09n': '🌧️',
    '10d': '🌧️',
    '10n': '🌧️',
    '11d': '⛈️',
    '11n': '⛈️',
    '13d': '❄️',
    '13n': '❄️',
    '50d': '🌫️',
    '50n': '🌫️'
};

// Font Awesome icon mapping
const fontAwesomeIcons = {
    '01d': 'fas fa-sun',
    '01n': 'fas fa-moon',
    '02d': 'fas fa-cloud-sun',
    '02n': 'fas fa-cloud-moon',
    '03d': 'fas fa-cloud',
    '03n': 'fas fa-cloud',
    '04d': 'fas fa-cloud',
    '04n': 'fas fa-cloud',
    '09d': 'fas fa-cloud-rain',
    '09n': 'fas fa-cloud-rain',
    '10d': 'fas fa-cloud-rain',
    '10n': 'fas fa-cloud-rain',
    '11d': 'fas fa-bolt',
    '11n': 'fas fa-bolt',
    '13d': 'fas fa-snowflake',
    '13n': 'fas fa-snowflake',
    '50d': 'fas fa-smog',
    '50n': 'fas fa-smog'
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    fetchWeatherByCity(CONFIG.DEFAULT_CITY);
});

// Event Listeners
function setupEventListeners() {
    elements.searchBtn.addEventListener('click', handleSearch);
    elements.cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    elements.locationBtn.addEventListener('click', handleGeolocation);
}

function handleSearch() {
    const city = elements.cityInput.value.trim();
    if (city) {
        fetchWeatherByCity(city);
        elements.cityInput.value = '';
    }
}

function handleGeolocation() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }

    elements.locationBtn.disabled = true;
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherByCoords(latitude, longitude);
            elements.locationBtn.disabled = false;
        },
        (error) => {
            showError('Unable to get your location: ' + error.message);
            elements.locationBtn.disabled = false;
        }
    );
}

// API Calls
async function fetchWeatherByCity(city) {
    if (!CONFIG.API_KEY || CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please add your OpenWeatherMap API key to the CONFIG object');
        return;
    }

    try {
        showLoading();
        clearError();

        // Get coordinates from city name
        const geoResponse = await fetch(
            `${CONFIG.BASE_URL}/find?q=${encodeURIComponent(city)}&appid=${CONFIG.API_KEY}`
        );

        if (!geoResponse.ok) throw new Error('City not found');
        const geoData = await geoResponse.json();

        if (geoData.list.length === 0) throw new Error('City not found');

        const { lat, lon } = geoData.list[0];
        await fetchWeatherByCoords(lat, lon);
    } catch (error) {
        showError(error.message);
    }
}

async function fetchWeatherByCoords(lat, lon) {
    if (!CONFIG.API_KEY || CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
        showError('Please add your OpenWeatherMap API key to the CONFIG object');
        return;
    }

    try {
        showLoading();
        clearError();

        // Fetch current weather and forecast
        const weatherResponse = await fetch(
            `${CONFIG.BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNIT}`
        );

        if (!weatherResponse.ok) throw new Error('Failed to fetch weather data');
        const weatherData = await weatherResponse.json();

        // Update UI with fetched data
        updateCurrentWeather(weatherData);
        updateHourlyForecast(weatherData);
        updateDailyForecast(weatherData);
        updateLastUpdated();
    } catch (error) {
        showError(error.message);
    }
}

// UI Updates
function updateCurrentWeather(data) {
    const current = data.list[0];
    const { temp, feels_like, humidity, pressure } = current.main;
    const { speed } = current.wind;
    const { description, icon } = current.weather[0];
    const { name } = data.city;
    const visibility = (current.visibility / 1000).toFixed(1);

    const tempUnit = CONFIG.UNIT === 'metric' ? '°C' : '°F';
    const speedUnit = CONFIG.UNIT === 'metric' ? 'm/s' : 'mph';

    const html = `
        <div class="weather-info">
            <div class="weather-main">
                <div class="city-name">${name}, ${data.city.country}</div>
                <div class="weather-description">${description}</div>
                <div class="temperature">${Math.round(temp)}${tempUnit}</div>
                <div class="temperature-range">
                    Feels like ${Math.round(feels_like)}${tempUnit}
                </div>
            </div>
            <div class="weather-stats">
                <div class="stat-item">
                    <span class="stat-label"><i class="fas fa-cloud-sun"></i> Condition</span>
                    <span class="stat-value">${description}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label"><i class="fas fa-droplets"></i> Humidity</span>
                    <span class="stat-value">${humidity}%</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label"><i class="fas fa-wind"></i> Wind Speed</span>
                    <span class="stat-value">${speed} ${speedUnit}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label"><i class="fas fa-gauge"></i> Pressure</span>
                    <span class="stat-value">${pressure} mb</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label"><i class="fas fa-eye"></i> Visibility</span>
                    <span class="stat-value">${visibility} km</span>
                </div>
            </div>
        </div>
    `;

    elements.currentWeather.innerHTML = html;

    // Update detail cards
    elements.humidity.textContent = `${humidity}%`;
    elements.windSpeed.textContent = `${speed} ${speedUnit}`;
    elements.visibility.textContent = `${visibility} km`;
    elements.pressure.textContent = `${pressure} mb`;
    elements.feelsLike.textContent = `${Math.round(feels_like)}${tempUnit}`;
    
    // UV Index would require a separate API call (part of One Call API)
    elements.uvIndex.textContent = 'N/A';
}

function updateHourlyForecast(data) {
    const hourlyData = data.list.slice(0, 8); // Next 24 hours (8 * 3-hour intervals)
    let html = '';

    hourlyData.forEach(item => {
        const date = new Date(item.dt * 1000);
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const temp = Math.round(item.main.temp);
        const icon = item.weather[0].icon;
        const description = item.weather[0].main;
        const pop = (item.pop * 100).toFixed(0); // Probability of precipitation
        const tempUnit = CONFIG.UNIT === 'metric' ? '°C' : '°F';

        html += `
            <div class="forecast-item">
                <div class="forecast-time">${hours}:${minutes}</div>
                <i class="${fontAwesomeIcons[icon]} forecast-icon"></i>
                <div class="forecast-temp">${temp}${tempUnit}</div>
                <div class="forecast-desc">${description}</div>
                <div class="forecast-pop">💧 ${pop}%</div>
            </div>
        `;
    });

    elements.hourlyContainer.innerHTML = html;
}

function updateDailyForecast(data) {
    // Get one entry per day (at noon)
    const dailyData = {};

    data.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toDateString();

        if (!dailyData[day]) {
            dailyData[day] = item;
        }
    });

    let html = '';
    Object.values(dailyData).slice(0, 5).forEach(item => {
        const date = new Date(item.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const tempMax = Math.round(item.main.temp_max);
        const tempMin = Math.round(item.main.temp_min);
        const icon = item.weather[0].icon;
        const description = item.weather[0].main;
        const tempUnit = CONFIG.UNIT === 'metric' ? '°C' : '°F';

        html += `
            <div class="forecast-item">
                <div class="forecast-time">${dayName}</div>
                <i class="${fontAwesomeIcons[icon]} forecast-icon"></i>
                <div class="forecast-temp">${tempMax}/${tempMin}${tempUnit}</div>
                <div class="forecast-desc">${description}</div>
            </div>
        `;
    });

    elements.dailyContainer.innerHTML = html;
}

// Helper Functions
function showLoading() {
    elements.currentWeather.innerHTML = `
        <div class="loading">
            <i class="fas fa-spinner fa-spin"></i> Loading weather data...
        </div>
    `;
}

function showError(message) {
    elements.errorMessage.textContent = `⚠️ ${message}`;
    elements.errorMessage.classList.add('show');
}

function clearError() {
    elements.errorMessage.classList.remove('show');
}

function updateLastUpdated() {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    elements.lastUpdated.textContent = time;
}