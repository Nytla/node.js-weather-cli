import https from 'https';
import { getKeyValue, TOKEN_DICTIONARY } from './storage.service.js';
import { printError } from './log.service.js';
import axios from 'axios';

const ICONS = {
    '01': '☀️',
    '02': '🌤️',
    '03': '☁️',
    '04': '☁️',
    '09': '🌧️',
    '10': '🌦️',
    '11': '🌩️',
    '13': '❄️',
    '50': '🌫️'
};

const getIcon = (icon) => {
    if (!icon) return '';
    // OpenWeather возвращает иконки вида "10d" / "10n" — берём первые 2 символа
    const code = icon.slice(0, 2);
    return ICONS[code] ? ICONS[code] + ' ' : '';
}

const getWeather = async (city) => {
    // const set_url = `api.openweathermap.org/data/2.5/weather?q=${city}&appid=${token}`;

    const token = await getKeyValue(TOKEN_DICTIONARY.token);

    if (!token) {
        throw new Error('Token not found!');
    }

    // Use AXIOS
    const { data, responce, error } = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
            'q': city,
            'appid': token,
            'lang': 'ru',
            'units': 'metric'
        }
    });

    // console.log('data=');
    // console.log(data);

    return data;

/* USE URL
    const set_url = new URL('https://api.openweathermap.org/data/2.5/weather')
    set_url.searchParams.append('q', city);
    set_url.searchParams.append('appid', token);
    set_url.searchParams.append('lang', 'ru');
    set_url.searchParams.append('units', 'metric');

// console.log(set_url);
// https://api.openweathermap.org/data/2.5/weather?q=kiev&appid=10d06bde92edbadbef1dbbc18b6a5284&lang=ru&units=metric

    https.get(set_url, (response) => {
        let result = '';
        response.on('data', (chunk) => {
            result += chunk;
        });

        response.on('end', () => {
            console.log(result);
        });

        response.on('error', (error) => {
            printError(error);
        });
    });
*/
};

export { getWeather, getIcon }