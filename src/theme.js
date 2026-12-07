import { THEMES } from "./constant.js";

export function setTheme(conditions) {
    const weather = conditions.weather;
    const time =  conditions.time === 'noon' ? 'day' : 'night';

    if ((conditions.time === 'morning' || conditions.time === 'evening') && weather === 'clear') {
        loadTheme(THEMES.sunset)
        return;
    }

    if (['clear'].includes(weather)) loadTheme(THEMES[time].clear);
    if (['rain', 'thunder'].includes(weather)) loadTheme(THEMES[time].rain);
    if (['fog', 'snow', 'cloud'].includes(weather)) loadTheme(THEMES[time].fog);
}

function loadTheme(theme) {

    document.documentElement.style.setProperty('--bg-start', theme.bgStart || "#181e4b")
    document.documentElement.style.setProperty('--bg-end', theme.bgEnd || "#0b0f1e")
}