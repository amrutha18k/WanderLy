async function getWeather() {
    const response = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=35.0116&longitude=135.7681&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m'
    );

    const data = await response.json();

    console.log(data);
}

export default getWeather;