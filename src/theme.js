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
    document.querySelector('#meta[name="theme-color"]')?.setAttribute("content", theme.bgStart || '#FFF')
    document.documentElement.style.setProperty('--bg-start', theme.bgStart || '#181e4b')
    document.documentElement.style.setProperty('--bg-end', theme.bgEnd || '#0b0f1e')
    document.documentElement.style.setProperty('--bg-secondary', theme.bgSecondary || '#161c38')
    document.documentElement.style.setProperty('--bg-info', theme.bgInfo || '#0d1741')
    document.documentElement.style.setProperty('--bg-selected', theme.bgSelected || '#1c2746')
    document.documentElement.style.setProperty('--bg-trans', theme.bgTrans || 'rgba(146, 172, 219, 0.2)')

    document.documentElement.style.setProperty('--bordor-selected', theme.brSelected || '#355888')
    document.documentElement.style.setProperty('--bordor-secondary', theme.brSecondary || '#2a3157')
    document.documentElement.style.setProperty('--bordor-primary', theme.brPrimary || 'rgba(60, 72, 138, 0.65)')

    document.documentElement.style.setProperty('--text-base', theme.txtBase || '#fff')
    document.documentElement.style.setProperty('--text-selected', theme.txtSelected || '#7eb3fc')
    document.documentElement.style.setProperty('--text-head', theme.txtHead || '#797ea5')
    document.documentElement.style.setProperty('--text-primary', theme.txtPrimary || '#96a8cc')
    document.documentElement.style.setProperty('--text-main', theme.txtMain || '#5f6e9b')
    document.documentElement.style.setProperty('--text-secondary', theme.txtSecondary || '#516999')

    document.documentElement.style.setProperty('--highlight-primary', theme.hiPrimary || '#e0b048')
    document.documentElement.style.setProperty('--highlight-secondary', theme.hiSecondary || '#644d1b')
    document.documentElement.style.setProperty('--highlight-bg', theme.hiBg || 'rgb(29, 25, 25)')
}