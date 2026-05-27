#!/usr/bin/env node
import { getArgs } from "./helpers/args.js";
import { getWeather, getIcon } from "./services/api.service.js";
import { printHelp, printSuccess, printError, printWeather } from "./services/log.service.js";
import { saveKeyValue, TOKEN_DICTIONARY, getKeyValue } from "./services/storage.service.js";
import { askQuestion } from "./helpers/prompt.js";
 
const saveToken = async (token) => {
    if (!token.length) {
        printError('Please send token!');
        return;
    }

    try {
        await saveKeyValue(TOKEN_DICTIONARY.token, token);
        printSuccess('Token saved.');
    } catch(e) {
        printError(e.message);
    }
};

const saveCity = async (city) => {
    if (!city.length) {
        printError('Please send city!');
        return;
    }

    try {
        await saveKeyValue(TOKEN_DICTIONARY.city, city);
        // await getWeather(city);
        printSuccess('City saved.');
    } catch(e) {
        printError(e.message);
    }
};

const getForecast = async () => {
    try {
        // Get WEATHER
        // const weather = await getWeather('kiev');
        let city = process.env.CITY ?? await getKeyValue(TOKEN_DICTIONARY.city);

        if (!city) {
            city = await askQuestion('Введите название города: ');
            if (!city) {
                throw new Error('City not set!');
            }
            await saveKeyValue(TOKEN_DICTIONARY.city, city);
        }

        const weather = await getWeather(city);

        // Show WEATHER
        printWeather(weather, getIcon(weather.weather[0].icon));
    } catch(e) {
        if (e?.responce?.status==404) {
            printError('City not correct!');
        } else if (e?.responce?.status==401) {
            printError('Token not correct!');
        } else {
            printError(e.message);
        }
    }
};

const initCLI = () => {
    // console.log('_START');
    // console.log(process.argv);

    // GLOBAL VARS
    // console.log(process.env);
    // process.env.TOKEN = '10d06bde92edbadbef1dbbc18b6a5284';
    // console.log(process.env.TOKEN);

    const args = getArgs(process.argv);
    // console.log(args);

    if (args.h) {
        // Show HELP in condole
        return printHelp();
    }
    if (args.c) {
        // Save city for weather
        return saveCity(args.c);
    }
    if (args.t) {
        // Save token for weather
        return saveToken(args.t);
    }

    // Init weather
    return getForecast();
};

initCLI();