# Sky Sphere

A modern, feature-rich weather application built with vanilla JavaScript. Search city and get real-time weather conditions, hourly forecasts, and 7-day forecasts for cities around the world.

Sky Sphere combines a dynamic weather-based interface with intelligent caching, location management, and offline fallback support to provide a smooth and reliable weather experience.

**[Live Demo →](https://sky-sphere.netlify.app)**

![Light Theme Preview](static/preview-light.png)
![Dark Theme Preview](static/preview-dark.png)

---

## Features

**Weather & Forecasts**
- Real-time weather conditions with detailed atmospheric information.
- Hourly weather forecasts.
- 7-day weather forecasts.
- Weather insights based on current conditions.
- Dynamic themes that adapt to weather conditions and time of day.

**Search & Location**
- Automatic location detection using the browser Geolocation API.
- IP-based location detection as a fallback.
- City search with live suggestions.
- Detailed location information.
- Set and manage a default location.
- Recent search history.

**Favorites & Personalization**
- Save favorite locations for quick access.
- View weather conditions for multiple favorite cities.
- Customizable weather units and preferences.

**Caching & Offline Support**
- Local weather caching to minimize unnecessary API requests.
- Cache expiration and automatic refresh.
- Stale cache fallback when weather requests fail.
- Offline support for previously cached weather data.
- Smart handling of outdated forecast data.

---

## Tech Stack

| Technology | Purpose |
|----------|--------|
| HTML5 | Application structure |
| CSS3 | Styling, responsive layouts and dynamic themes |
| Vanilla JavaScript | Application logic and asynchronous operations |
| Open-Meteo API | Weather data and city search |
| Nominatim API | Reverse geocoding |
| HackMyIP | IP-based geolocation |
| LocalStorage | Persistent client-side storage |

No frontend frameworks or backend services are required.

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/abdullahghazi-swe/Weather-app.git
```
### Run the Application
1. Open the project using a local development server (such as VS Code Live Server).
2. Open the application in your browser.

---

## Deployment 
Sky Sphere is deployed using netlify.

The application runs entirely on the client side and uses publicly accessible APIs, so no custom backend or API key configuration is required.

## Data & APIs

Sky Sphere uses the following external services:

- Open-Meteo: Weather forecasts and geocoding
- Nominatim: Reverse geocoding and location information
- HackMyIP: Approximate IP-based location detection

## Caching Strategy

Sky Sphere uses LocalStorage to reduce unnecessary API requests and provide fallback weather data when network requests fail

- Fresh cached data is displayed immediately without requiring another API request.
- Expired cache entries trigger an API request to fetch fresh weather data.
- If refreshing fails, previously cached weather can be displayed as stale data.
- Outdated forecast entries are filtered to avoid displaying past hourly forecasts.

---

## Feedback
 
Found a bug or have a feature request? [Submit feedback here →](https://docs.google.com/forms/d/e/1FAIpQLScgmrguiYPvi3kPJE41NPZ7JnKaP2LZmUHNz3h_mDBI8wzMcw/viewform?usp=dialog)
 
---

## Author

**Abdullah Ghazi** <br>
GitHub: https://github.com/abdullahghazi-swe <br>
LinkedIn: https://www.linkedin.com/in/abdullah-ghazi-swe/
