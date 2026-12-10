export const WEATHER_ICONS = {
  day: {
    0: "☀️",
    1: "☀️",
    2: "⛅",
    80: "🌦️",
    81: "🌦️",
    82: "⛈️",
    85: "🌨️",
    86: "🌨️",
  },

  night: {
    0: "🌙",
    1: "🌙",
    2: "☁️",
    80: "🌧️",
    81: "🌧️",
    82: "⛈️",
    85: "🌨️",
    86: "🌨️",
  },

  general: {
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌧️",
    53: "🌧️",
    55: "🌧️",
    56: "🌧️",
    57: "🌧️",
    61: "🌧️",
    63: "🌧️",
    65: "🌧️",
    66: "🌧️",
    67: "🌧️",
    71: "🌨️",
    73: "🌨️",
    75: "❄️",
    77: "🌨️",
    95: "⛈️",
    96: "⛈️",
    99: "⛈️",
  },
};

export const WEATHER_CODES = {
	0: "Clear",
	1: "Clear",
	2: "Partly Cloudy",
	3: "Cloudy",
	45: "Foggy",
	48: "Heavy Fog",
	51: "Light Drizzle",
	53: "Moderate Drizzle",
	55: "Dense Drizzle",
	56: "Light Freezing Drizzle",
	57: "Dense Freezing Drizzle",
	61: "Slight Rain",
	63: "Moderate Rain",
	65: "Heavy Rain",
	66: "Light Freezing Rain",
	67: "Heavy Freezing Rain",
	71: "Slight Snowfall",
	73: "Moderate Snowfall",
	75: "Heavy Snowfall",
	77: "Snow Grains",
	80: "Slight Rain Showers",
	81: "Moderate Rain Showers",
	82: "Violent Rain Showers",
	85: "Slight Snow Showers",
	86: "Heavy Snow Showers",
	95: "Thunderstorm",
	96: "Thunderstorm with Slight Hail",
	97: "Heavy Thunderstorm",
	99: "Thunderstorm with Heavy Hail"
};

export const INSIGHTS = [

  { time: "morning", temp: "cold", weather: "clear", message: "Crisp, clear morning. A light jacket and a short walk will feel great." },
  { time: "noon", temp: "hot", weather: "clear", message: "Hot sun overhead. Wear sunscreen, drink plenty of water and avoid long stretches outdoors." },
  { time: "evening", temp: "moderate", weather: "rain", message: "A mild, rainy evening. Grab an umbrella and enjoy the calm." },
  { time: "night", temp: "freezing", weather: "snow", message: "Freezing, snowy night. Bundle up and watch for icy roads." },

  { time: "morning", weather: "fog", message: "Foggy morning. Drive carefully and use low-beam headlights." },
  { time: "morning", weather: "rain", message: "Rainy morning. Keep an umbrella by the door before you head out." },
  { time: "morning", weather: "clear", message: "Clear morning sky. A great time for a walk or workout." },
  { time: "noon", weather: "thunder", message: "Thunderstorms around midday. Stay indoors and away from open areas." },
  { time: "noon", weather: "cloud", message: "Clouds are softening the midday sun. Comfortable for running errands." },
  { time: "noon", weather: "rain", message: "Rainy midday. Keep an umbrella with you and watch for wet roads." }, 
  { time: "evening", weather: "rain", message: "Rainy evening. Keep an umbrella handy on your way home." },
  { time: "evening", weather: "clear", message: "Clear evening. A nice time to catch the sunset." },
  { time: "evening", weather: "fog", message: "Fog is settling in this evening. Take extra care if you're driving." },
  { time: "night", weather: "clear", message: "Clear night sky. Perfect weather for stargazing." },
  { time: "night", weather: "rain", message: "Rain tonight. A cozy night in sounds about right." },
  { time: "night", weather: "cloud", message: "Clouds are covering the night sky, limiting views of the stars and moon." },

  { time: "morning", temp: "freezing", message: "Freezing morning. Watch for frost and icy patches." },
  { time: "morning", temp: "hot", message: "Already hot this morning. Do outdoor tasks early before the heat peaks." },
  { time: "morning", temp: "moderate", message: "Mild morning. Comfortable conditions to start the day outside." },
  { time: "noon", temp: "hot", message: "Peak heat of the day. Stay out of direct sun and keep hydrated." },
  { time: "noon", temp: "cold", message: "Cold even at midday. Keep a warm layer on while you're out." },
  { time: "noon", temp: "warm", message: "Warm midday. Light clothing and some water will keep you comfortable." },
  { time: "evening", temp: "warm", message: "Warm evening. Perfect for spending time outside." },
  { time: "evening", temp: "cold", message: "It's getting chilly this evening. Carry an extra layer." },
  { time: "evening", temp: "moderate", message: "Pleasant evening temperature. A good time for a stroll." },
  { time: "night", temp: "cold", message: "Cold night. Keep warm and keep the windows closed." },
  { time: "night", temp: "hot", message: "A hot night. Keep a fan or AC handy and stay hydrated." },
  { time: "night", temp: "freezing", message: "Freezing night. Frost is likely, so bundle up and stay cozy." },

  { weather: "clear", message: "Clear skies. Great conditions to be outside." },
  { weather: "clear", message: "No clouds in sight. Visibility is good all around." },
  { weather: "cloud", message: "Cloudy skies. It may feel a little cooler and duller than usual." },
  { weather: "fog", message: "Fog reduces visibility. Take it slow on the roads." },
  { weather: "rain", message: "Rain expected. Carry an umbrella or a waterproof jacket." },
  { weather: "snow", message: "Snowfall expected. Dress warmly and allow extra travel time." },
  { weather: "thunder", message: "Thunderstorms in the area. Stay indoors until they pass." }
];

export const THEMES = {
    day: {
      clear: {
        name: "clear day",
        bgStart: '#c5e6e1',
        bgEnd: '#75B1D9',
      },
      rain: {
        name: "rain day",
        bgStart: '#32567a',
        bgEnd: '#1f3757',
      },
      fog: {
        name: "fog day",
        bgStart: '#f3fcff',
        bgEnd: '#b5b5b6',
      }
    },
    night: {
      clear: {
        name: "clear night",
        bgStart: '#181e4b',
        bgEnd: '#0b0f1e',
      },
      rain: {
        name: "rain night",
        bgStart: '#0e243b',
        bgEnd: '#0a172e',
      },
      fog: {
        name: "fog night",
        bgStart: '#4b4d66',
        bgEnd: '#404355',
        bgSecondary: '#FFFFFF1A',
        bgInfo: '#FFFFFF1A',
        bgSelected: '#FFFFFF30',
        bgTrans: 'rgba(0, 0, 0, 0.3)',

        brPrimary: '#FFFFFF50',
        brSelected: '#FFFFFF60',
        brSecondary: '#FFFFFF40',

        txtBase: '#e5e5e7',
        txtSelected: '#ffffff',
        txtHead: '#b1b1b4',
        txtPrimary: '#c1c1c4',
        txtMain: '#ababad',
        txtSecondary: '#9e9ea0',

        hiPrimary: '#e0b048',
        hiSecondary: '#644d1b',
        hiBg: 'rgb(29, 25, 25)',
      }
    },
    sunset: {
      name: "clear sunset",
      bgStart: '#d0eeec',
      bgEnd: '#f3c063',
    }
  }
