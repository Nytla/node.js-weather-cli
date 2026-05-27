import chalk from 'chalk';
import dedent from 'dedent-js';

const printError = (error) => {
    console.log(chalk.bgRed('ERROR: ' + error));
}

const printSuccess = (message) => {
    console.log(chalk.bgGreen('SUCCESS: ' + message));
}

const printHelp = () => {

    console.log(chalk.bgCyan(' HELP: ' + "\n" +
        'Without params - Show weather.' + "\n" +
        '-c [CITY] - for city location set.' + "\n" +
        '-h for HEPL show.' + "\n" +
        '-t [API_KEY] seve.'
    ));

    // console.log(dedent`
    // console.log(`
    //     ${chalk.bgCyan}(' HELP: ')
    //     Without params - Show weather.
    //     -c [CITY] - for city location set.
    //     -h for HEPL show.
    //     -t [API_KEY] seve.
    // `);
}

const printWeather = (result, icon) => {
    console.log(chalk.bgBlue(' WEATHER: ' + "\n" + 'Погода в городе: ' + result.name + "\n" +
        icon + result.weather[0].description + "\n" +
        'Температура: ' + result.main.temp + '°C (ощущается, как: ' + result.main.feels_like + '°C)' + "\n" +
        'Влажность: ' + result.main.humidity + '%' + "\n" +
        'Скорость ветра: ' + result.wind.speed + ' м/с'
    ));
}

export { printError, printSuccess, printHelp, printWeather };