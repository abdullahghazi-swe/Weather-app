import { locBox, time, city, country, weather, weatherIcon, temp, humidity, wind, hourList, precip, precipProb, dew, uv, feels, pressure, visibility, aqi, dailyList, searchResult, search, star, defaultText, update, favorites, favList, favStar, favText, searchBtn, defaultBtn, favBtn, rightScroll, leftScroll, retryBtn, insightBox } from "./dom.js";
import { tempUnit, feelsUnit, windUnit, visibUnit, dewUnit, presUnit, precipUnit  } from "./dom.js";
import { removeLoading } from "./loading.js";
import { state } from "./state.js";
import { formateTime, cleanHourTime, cleanDay, checkDefault, checkInFavorites, convertTemp, convertPrecip, convertPressure, convertWind, convertVisib, getTimezoneDateTime, checkDay, getRandomIndex, createIcon, track } from "./utils.js";
import { WEATHER_ICONS, WEATHER_CODES, INSIGHTS } from "./constant.js";
import { closeFavs, showSearch } from "./events.js";
import { setConditions } from "./conditons.js";
import { setTheme } from "./theme.js";

let renderAnalyticsTracked = false;

export function render() {
    setConditions(state.weatherData.weatherCode, getTimezoneDateTime(state.location.timezone), state.weatherData.apparentTemp)
    resetUI();

    showTime(state.location.timezone)
    city.textContent = state.location.city;
    country.textContent = showCountry(state.location.province, state.location.country);

    temp.textContent = convertTemp(state.weatherData.temperature, state.units.temp);
    feels.textContent = convertTemp(state.weatherData.apparentTemp, state.units.temp);
    weather.textContent = getWeatherState(state.weatherData.weatherCode);
    precipProb.textContent = state.weatherData.precipProbability;
    weatherIcon.appendChild(getWeatherIcon(getIconName(state.weatherData.weatherCode, getTimezoneDateTime(state.location.timezone)), true));
    insightBox.textContent = setInsights();

    wind.textContent = convertWind(state.weatherData.windSpeed, state.units.wind);
    uv.textContent = state.weatherData.uvIndex;
    aqi.textContent = state.weatherData.aqi
    visibility.textContent = convertVisib(state.weatherData.visibility, state.units.visib);

    humidity.textContent = state.weatherData.humidity;
    pressure.textContent = convertPressure(state.weatherData.pressure, state.units.pres);
    precip.textContent = convertPrecip(state.weatherData.precipitation, state.units.precip);
    dew.textContent = convertTemp(state.weatherData.dewPoint, state.units.temp);

    showUpdateTime(state.weatherData.updateTime);

    createHourList(state.hourlyData, hourList);
    createDailyList(state.dailyData, dailyList);

    addSetDefault(state.location.coordinates);
    addFavOption(state.location.coordinates);

    setUnits()

    if (state.weatherData.source === 'expiredCache') {
        showOffline();
    }

    if (state.location.approx) {
        addChangeLocation();
    }
    removeLoading();
    renderRecentSearches();
    setTheme(state.conditions)
    if (!renderAnalyticsTracked) {
        renderAnalyticsTracked = true;
        track("successfull_loaded")
    }
    
}

function getWeatherState(code) {
    return WEATHER_CODES[code] || 'Clear';
}



function createHourList(allHours, list) {
    list.scrollTo({left:0});
    list.innerHTML = '';
    const now = getTimezoneDateTime(state.location.timezone);

    const remainingHours = allHours.filter(hour => hour.time.slice(0, 13) >= now.slice(0, 13)).slice(0, 13)

    for (const hour of remainingHours) {
        const card = document.createElement('div')
        card.classList.add('hour-card')
        
        const hourLable = document.createElement('div')
        const hourWeather = document.createElement('div')
        const hourTemp = document.createElement('p')

        hourLable.textContent = cleanHourTime(hour.time);
        hourLable.className = 'hourTime';
        
        hourWeather.appendChild(getWeatherIcon(getIconName(hour.weather, hour.time)));
        hourWeather.className = 'hourWeather';

        hourTemp.textContent = `${convertTemp(hour.temp, state.units.temp)} ${state.units.temp === "celsius" ? "°C": "°F"}`;
        hourTemp.className = 'hourTemp'

        if (hour.time.slice(0, 13) === now.slice(0, 13)) {
            hourLable.textContent = "Now";
            hourTemp.textContent = `${convertTemp(state.weatherData.temperature, state.units.temp)} ${state.units.temp === "celsius" ? "°C": "°F"}`;
            card.classList.add('now-hour');
            hourLable.style.color = 'var(--text-selected)';
        }

        card.append(hourLable, hourWeather, hourTemp)
        list.appendChild(card)
    }

    if (list.scrollWidth > list.clientWidth) {
        rightScroll.classList.add("show");
    }

    if (!list.children.length) {
        list.parentElement.classList.add('hide');
    }
}

function createDailyList(daily, list) {
    list.innerHTML = "";

    const now = getTimezoneDateTime(state.location.timezone);
    const days = daily.filter(day => day.date >= now.slice(0, 10)).slice(0, 7)

    const highestTemp = days.reduce((highest, temp) => Math.max(highest, temp.tempMax), -Infinity)
    const lowestTemp = days.reduce((lowest, temp) => Math.min(lowest, temp.tempMin), Infinity)

    for (const day of days) {
        const card = document.createElement('div')
        card.classList.add('day-card')
        
        const dayBox = document.createElement('div')
        const weatherBox = document.createElement('div')

        dayBox.className = 'dayBox'
        weatherBox.className = 'weatherBox'

        const weekDay = document.createElement('div')
        const weather = document.createElement('div')
        const icon = document.createElement('div')

        weekDay.className = 'weekDay'
        weather.className = 'weekDayWeather'
        icon.className = 'daily-icon'

        const precipBox = document.createElement('span')
        const tempBox = getDailyTempBox(day.tempMin, day.tempMax, highestTemp, lowestTemp)

        precipBox.className = 'dailyPrecip'
        tempBox.className = 'dailyTempBox'

        weekDay.textContent = cleanDay(day.date, now)
        precipBox.textContent = `${day.precipitaion}%`;

        icon.appendChild(getWeatherIcon(getIconName(day.weather)));
        weather.append(icon, getWeatherState(day.weather));
        dayBox.append(weekDay, weather)
        weatherBox.append(tempBox, precipBox)
        
        card.append(dayBox, weatherBox)
        list.appendChild(card)
    }
    list.lastElementChild.classList.add('last-day')
}

function getDailyTempBox(min, max, highest, lowest) {
    const weekTempDiff = highest - lowest;
    const dayTempDiff = max - min;
    const lowDiff = min - lowest;

    const percentOfWeek =  Math.round(dayTempDiff / weekTempDiff * 100)
    const percentOfLow = Math.round(lowDiff / weekTempDiff * 100)
    
    const dailyTemp = document.createElement('div')
    const minBox = document.createElement('span')
    const maxBox = document.createElement('span')

    const tempBox = document.createElement('div')
    const tempBar = document.createElement('div')

    tempBox.className = 'tempBarBox'
    tempBar.className = 'tempBar'

    tempBar.style.width = `${percentOfWeek}%`
    tempBar.style.marginLeft = `${percentOfLow}%`

    minBox.textContent = `${convertTemp(min, state.units.temp)} ${state.units.temp === "celsius" ? "°C": "°F"}`;
    maxBox.textContent = `${convertTemp(max, state.units.temp)} ${state.units.temp === "celsius" ? "°C": "°F"}`;

    maxBox.className = 'maxTemp';

    tempBox.appendChild(tempBar)

    dailyTemp.append(minBox, tempBox, maxBox)

    return dailyTemp;
}

export function renderSearchResults() {
    searchResult.innerHTML = '';

    for (const city of state.searchResult) {
        searchResult.append(createSearchResult(city))
    }

    searchResult.classList.add('show-results')
}

export function renderRecentSearches() {
    searchResult.innerHTML = '';

    for (const city of state.recentSearches) {
        searchResult.prepend(createSearchResult(city))
    }
}

function createSearchResult(city) {
    const box = document.createElement('div');
    const cityName = document.createElement('div');
    const details = document.createElement('div');

    const state = city.admin1 ? `${city.admin1}, ` : '';
    const district = city.admin2 ? `${city.admin2}, ` : '';
    const division = city.admin3 ? `${city.admin3}, ` : '';
    const country = city.country ? `${city.country}` : '';

    box.classList.add('city-result')
    box.dataset.id = city.id;

    details.className = 'area-details';
    cityName.className = 'city-name'

    cityName.textContent = city.name;
    details.textContent = division + district + state + country;

    if (details.textContent === '') {
        details.textContent = 'none'
        details.classList.add('invisible')
    }
    box.append(cityName, details)

    return box;
}

function addChangeLocation() {
    const note = document.createElement('span');
    const btn = document.createElement('btn');

    note.textContent = "Approximate";
    btn.textContent = "Change";

    note.className = 'approx';
    btn.className = 'changeBtn';
    
    btn.addEventListener('click', showSearch);

    note.append(btn);
    city.append(note);
}

function resetUI() {
    const appox = document.querySelector('.approx');
    if (appox) appox.remove();

    const offline = document.querySelector('.offline');
    if (offline) offline.remove();

    update.textContent = '';
    search.value = '';
    searchResult.classList.remove('show-results');
    search.classList.remove('active');
    hourList.parentElement.classList.remove('hide');
    rightScroll.classList.remove('show');
    leftScroll.classList.remove('show');
    retryBtn.classList.remove('show')
    weatherIcon.innerHTML = '';
}

function addSetDefault(currentCoords) {
    const isDefault = checkDefault(currentCoords);
    star.replaceChildren(createIcon('map-pin'))

    if (isDefault) {
        defaultText.textContent = "Default Location";
        defaultBtn.classList.add('selected');
    } else {
        defaultText.textContent = "Set as default";
        defaultBtn.classList.remove('selected');
    }
}

function showOffline() {
    update.textContent = `Offline · ${update.textContent}`;

    const offline = document.createElement('div')
    const text = document.createElement('p')
    text.append(createIcon('wifi-off'), 'Offline — showing cached data')
    offline.className = 'offline';
    retryBtn.classList.add('show')
    offline.append(text, retryBtn);
    

    locBox.append(offline);
}

function showUpdateTime(time) {
    const weatherTime = new Date(time);
    const now = new Date();

    const timeDiff = now - weatherTime;
    const minutes = Math.floor(timeDiff / (1000 * 60)) ;
    const hours = Math.floor(minutes / 60);

    let text;

    if (hours >= 24) {
        const days = Math.floor(hours / 24);
        text = `Updated ${days} ${days === 1 ? 'day' : 'days'} ago`;
    } else if (hours > 0) {
        text = `Updated ${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
    } else if (minutes <= 10) {
        text = 'Updated Just Now';
    } else {
        text = `Updated ${minutes} minutes ago`;
    }

    update.textContent = text;
}

export function renderFavorites(favs) {
    favList.innerHTML = "";
    favorites.classList.remove('show')

    for (let city of favs) {
        const favorite = createFavCard(city);
        
        favList.prepend(favorite);
    }

    if (favList.children.length) {
        favorites.classList.add('show')
    } 
}

function createFavCard(city) {
    const favBox = document.createElement('div');
    const cityBox = document.createElement('div');

    const cityName = document.createElement('div');

    favBox.dataset.id = city.id
    favBox.className = 'favorite-item';
    cityBox.className = 'cityBox';
    

    cityName.textContent = city.name;
    cityName.className = 'cityName';

    cityBox.append(cityName)

    if (city.weather !== null) {
        const weatherIcon = document.createElement('div');
        const iconBlock = document.createElement('div');
        const cityWeather = document.createElement('div');

        const weatherState = document.createElement('div');
        const temp = document.createElement('div');

        cityWeather.className = 'cityWeather';
        iconBlock.className = 'iconBlock';

        weatherIcon.appendChild(getWeatherIcon(favWeatherIcon(city.weather.timezone, city.weather.daily.sunset[0], city.weather.daily.sunrise[0], city.weather.current.weather_code)));
        weatherIcon.className = 'weatherIcon';

        weatherState.textContent = getWeatherState(city.weather.current.weather_code);
        weatherState.className = 'weatherState';

        temp.textContent = `${convertTemp(city.weather.current.temperature_2m, state.units.temp)} ${state.units.temp === "celsius" ? "°C": "°F"}`;
        temp.className = 'cityTemp';

        cityWeather.append(weatherState, temp)
        cityBox.append(cityWeather);
        iconBlock.append(weatherIcon)
        favBox.append(iconBlock);
    }

    if (city.weather === null || city.weather.source === 'expiredCache') {
        const btn = document.createElement('button')
        btn.replaceChildren(createIcon('refresh-cw'));

        btn.classList.add('retry-btn');
        favBox.append(btn);
    }
    
    favBox.append(cityBox);
    return favBox;
}


function addFavOption(coords) {
    const isFav = checkInFavorites(coords);
    favStar.replaceChildren(createIcon('star'));
    if (isFav) {
        favText.textContent = "Favorited";
        favBtn.classList.add('selected');
    } else {
        favText.textContent = "Add to Favorites";
        favBtn.classList.remove('selected');
    }
}

function setUnits() {

    tempUnit.textContent = state.units.temp === "celsius" ? "°C": "°F";
    feelsUnit.textContent = state.units.temp === "celsius" ? "°C": "°F";
    dewUnit.textContent = ` ${state.units.temp === "celsius" ? "°C": "°F"}`;
    precipUnit.textContent = ` ${state.units.precip === "millimeters" ? "mm": "in"}`;
    presUnit.textContent = ` ${state.units.pres === "hectopascals" ? "hPa": "mmHg"}`;
    windUnit.textContent = ` ${state.units.wind === "kilometersPerHour" ? "Km/h": state.units.wind === "milesPerHour" ? "mph": "kn"}`;
    visibUnit.textContent = ` ${state.units.visib === "kilometers" ? "Km": state.units.visib === "miles"? "mi": "m"}`;
}

function showTime(timezone) {
    clearInterval(state.interval)

    time.textContent = formateTime(timezone);
    
    state.interval = setInterval(() => {
        time.textContent = formateTime(timezone);
    }, 20 * 1000)
}

function showCountry(stateData, countryData) {
    country.classList.remove('invisible')

    if (!stateData && ! countryData) {
        country.classList.add('invisible')
    }

    if (!stateData && countryData) return countryData;

    return `${stateData}, ${countryData}`
}


function getIconName(code, time=null) {
    if (time) {
        const timeState = checkDay(state.dailyData, time);
        return WEATHER_ICONS[timeState][code] ?? WEATHER_ICONS.general[code];
    }

    return WEATHER_ICONS.day[code] ?? WEATHER_ICONS.general[code];
}

function getWeatherIcon(iconName, main=false) {
    
    const icon = document.createElement('img');
    icon.className = 'w-icon';
    icon.src = `./assets/weather/${main ? 'animated': 'static'}/${iconName}.svg`;
    icon.alt = `${iconName} icon`;
    return icon;
}

function favWeatherIcon(timezone, sunset, sunrise, code) {
    const now = getTimezoneDateTime(timezone);
    let timeState;
    if (now < sunrise || now >= sunset) {
        timeState = 'night';
    } else {
        timeState = 'day';
    }

    return WEATHER_ICONS[timeState][code] ?? WEATHER_ICONS.general[code];
}

function setInsights() {
    const time = state.conditions.time;
    const temp = state.conditions.temp;
    const weather = state.conditions.weather;

    const fullMatch = INSIGHTS.filter(insight => 
        insight.time === time &&
        insight.temp === temp &&
        insight.weather === weather);

    if (fullMatch.length !== 0) {
        return fullMatch[getRandomIndex(fullMatch.length)].message;
    }

    const halfMatch = INSIGHTS.filter(insight => 
        insight.time === time && (
        (insight.temp === temp && insight.weather === undefined) ||
        (insight.weather === weather && insight.temp === undefined))
    );

    if (halfMatch.length !== 0) {
        return halfMatch[getRandomIndex(halfMatch.length)].message;
    }

    const minMatch = INSIGHTS.filter(insight => 
        insight.weather === weather &&
        insight.time === undefined &&
        insight.temp === undefined);

    if (minMatch.length !== 0) {
        return minMatch[getRandomIndex(minMatch.length)].message;
    }

    return "It's always a good idea to stay prepared, even when the weather seems calm."
}