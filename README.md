# Weather app

Weather app built in vanilla Javascript that show weather and forcast of any city.

## Features
- Search any city
- Show recent searches
- Get city location information
- Get Current full weather data
- Get hourly forcast
- Get 7-day forcast
- Get approx location from Geolocation API
- Get IP based location as backup
- Set Default location
- Set Favorites
- Save cache weather data to minimize API calls
- Refresh expired weather 
- Units and prefrences
- Show stale weather on API failure
- Show Condition based weather insights
- Display Theme based on weather and time

## Tech Stack
- HTML5
- CSS3
- JavaScript (vanilla)
- Open-mateo Weather and Geolocation API
- Nominatim reverse geocoding API
- HackMyIP (IP based geolocation)

## How to run

1. Clone the repo
2. Open index.html in browser


## Future updates

- Add real icons
- Better themes
- Better Insights
- Better Accessibility
- More customaizbilty
- Accurate Weather
- More Details
- Fix minor UI bugs

## Cache Rules 

in 20 everything fine
in 1 hour everything fine but try refetch
1-12 hour old filter out passed hours and use hourly forcast to display current weather
just dont show hourly section if no hourly after filter
more than 24 cache is just too oldshow error state 