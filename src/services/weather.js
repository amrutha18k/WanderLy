
async function getWeather(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;

    const response = await fetch(url);

    if (!response.ok) {
        const errorDetails = await response.json();
        console.log("Weather API error:", errorDetails);
        throw new Error('Unable to fetch weather data');
    }

    const data = await response.json();

    return data;
}

export default getWeather;
