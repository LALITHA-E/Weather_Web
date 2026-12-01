function getWeather() {
  const city = document.getElementById("city").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`,
  )
    .then((response) => response.json())
    .then((data) => {
      const latitude = data.results[0].latitude;
      const longitude = data.results[0].longitude;

      return fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`,
      );
    })
    .then((response) => response.json())
    .then((weather) => {
      console.log("Weather Data:", weather);

      const temperature = weather.current.temperature_2m;
      const humidity = weather.current.relative_humidity_2m;
      const wind = weather.current.wind_speed_10m;

      document.getElementById("cityName").textContent = city;
      document.getElementById("temperature").textContent = temperature;
      document.getElementById("humidity").textContent = humidity + "%";
      document.getElementById("wind").textContent = wind + " km/h";
    })
    .catch((error) => {
      console.log("Error:", error);

      alert("City not found. Please try again.");
    });
}
