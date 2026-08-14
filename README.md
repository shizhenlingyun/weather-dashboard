# Weather Dashboard

A modern, responsive weather dashboard that fetches real-time weather data from the OpenWeatherMap API. Built with vanilla HTML, CSS, and JavaScript.

## Features

✨ **Real-time Weather Data**
- Current weather conditions with temperature, humidity, wind speed, and more
- Detailed weather information including "feels like" temperature and pressure
- Visual weather icons for quick at-a-glance information

🌡️ **Forecasts**
- Hourly forecast for the next 24 hours
- 5-day weather forecast
- Probability of precipitation for each time period

📍 **Location Support**
- Search weather by city name
- Get weather for your current location using geolocation
- Support for cities worldwide

🎨 **Beautiful UI**
- Responsive design that works on desktop, tablet, and mobile
- Smooth animations and transitions
- Dark theme with gradient backgrounds
- Font Awesome icons for visual appeal

🌍 **Flexible Units**
- Support for both Celsius and Fahrenheit
- Configurable wind speed units (m/s or mph)

## Setup Instructions

### 1. Get an API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your API key

### 2. Configure the Application

Open `app.js` and replace `YOUR_API_KEY_HERE` with your actual API key:

```javascript
const CONFIG = {
    API_KEY: 'your_actual_api_key_here',
    // ... rest of config
};
```

### 3. Run the Application

Simply open `index.html` in your web browser. That's it!

You can also serve it using a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npx http-server
```

Then visit `http://localhost:8000` in your browser.

## Configuration

Edit the `CONFIG` object in `app.js` to customize:

```javascript
const CONFIG = {
    API_KEY: 'your_api_key',           // OpenWeatherMap API key
    BASE_URL: 'https://api.openweathermap.org/data/2.5',
    DEFAULT_CITY: 'London',             // City shown on initial load
    UNIT: 'metric'                      // 'metric' for Celsius, 'imperial' for Fahrenheit
};
```

## API Used

**OpenWeatherMap API**
- Free tier: 60 calls/minute, 1,000,000 calls/month
- Provides current weather, forecasts, and historical data
- Supports worldwide locations
- More info: https://openweathermap.org/api

## Project Structure

```
weather-dashboard/
├── index.html          # HTML structure
├── styles.css          # Styling and responsive design
├── app.js              # JavaScript logic and API calls
└── README.md           # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

Note: Geolocation feature requires HTTPS or localhost

## Key Features Explained

### Current Weather
Displays the current weather conditions with:
- Temperature
- "Feels like" temperature
- Weather condition description
- Humidity percentage
- Wind speed
- Atmospheric pressure
- Visibility

### Hourly Forecast
Shows weather predictions for the next 24 hours (8 periods of 3 hours each) with:
- Time of forecast
- Temperature
- Weather condition icon
- Probability of precipitation

### 5-Day Forecast
Displays weather predictions for the next 5 days with:
- Day of the week
- High/Low temperatures
- Weather condition
- Weather icon

### Location Features
- **City Search**: Type any city name and press Enter or click Search
- **Geolocation**: Click the location button to use your current GPS coordinates
- **Default Location**: Shows London weather on initial load

## Customization

### Change Default City
Edit the `DEFAULT_CITY` in `app.js`:
```javascript
DEFAULT_CITY: 'New York',
```

### Change Temperature Unit
Edit the `UNIT` in `app.js`:
```javascript
UNIT: 'imperial'  // For Fahrenheit
```

### Modify Color Scheme
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00a8e8;
    --accent-color: #ff6b6b;
    /* ... other variables */
}
```

## Troubleshooting

### "API Key Required" Error
- Make sure you've added your OpenWeatherMap API key to `app.js`
- The API key must be valid and active

### "City not found" Error
- Check the spelling of the city name
- Try using the full city name with country code (e.g., "London, UK")

### Geolocation Not Working
- Ensure the site is accessed via HTTPS or localhost
- Check browser permissions for location access
- Some browsers require user permission for geolocation

### No Data Displayed
- Check browser console (F12) for error messages
- Verify your internet connection
- Ensure your API key is valid and hasn't reached rate limits

## Performance Tips

- The app caches data temporarily in memory
- Weather updates can be triggered by searching for a new city
- Auto-update is not implemented to avoid excessive API calls
- Geolocation requests are made on-demand only

## API Rate Limits

With the free OpenWeatherMap tier:
- 60 API calls per minute
- 1,000,000 calls per month

The app makes only necessary API calls when you:
- Search for a city
- Use geolocation
- Refresh the page

## Future Enhancements

- [ ] Auto-refresh weather data every 10 minutes
- [ ] Save favorite cities to local storage
- [ ] Dark/Light theme toggle
- [ ] Air quality index (AQI) display
- [ ] UV index display (requires One Call API)
- [ ] Severe weather alerts
- [ ] Weather charts and graphs
- [ ] Multi-language support
- [ ] Keyboard shortcuts
- [ ] PWA (Progressive Web App) capabilities

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from [Font Awesome](https://fontawesome.com/)
- Inspired by modern weather dashboard designs

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## Support

If you encounter any issues or have suggestions, please open an issue on GitHub.
