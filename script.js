async function getWeather() {

let city = document.getElementById("cityInput").value;

let url = `https://wttr.in/${city}?format=j1`;

let response = await fetch(url);

let data = await response.json();

let current = data.current_condition[0];

document.getElementById("weatherResult").innerHTML = `
    <h3>${city}</h3>
    <p>🌡 Temperature: ${current.temp_C}°C</p>
    <p>☁ Weather: ${current.weatherDesc[0].value}</p>
    <p>💧 Humidity: ${current.humidity}%</p>
    <p>🌬 Wind Speed: ${current.windspeedKmph} km/h</p>
`;

}

