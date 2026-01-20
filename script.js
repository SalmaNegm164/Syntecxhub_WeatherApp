const apiKey = "5207e6a343fec736f32893d43d034e23";
const unsplashKey = "yvX8rAHUREnWY0mNjgjv53u2zaVxpqJisgfH6oKpcQQ";

// Get weather from OpenWeather
async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherResult = document.getElementById("weatherResult");

  if (!city) {
    weatherResult.innerHTML = '<p class="text-danger">Please enter a city name</p>';
    return;
  }

  weatherResult.innerHTML = '<div class="spinner-border text-primary" role="status"></div>';

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherResult.innerHTML = `
      <h4>${data.name}</h4>
      <img src="${icon}" class="weather-icon" alt="weather icon">
      <div class="temp">${Math.round(data.main.temp)}°C</div>
      <div class="row mt-3">
        <div class="col">
          <i class="fa-solid fa-droplet text-primary info-icon"></i><br>
          Humidity<br>
          <strong>${data.main.humidity}%</strong>
        </div>
        <div class="col">
          <i class="fa-solid fa-wind text-secondary info-icon"></i><br>
          Wind<br>
          <strong>${data.wind.speed} m/s</strong>
        </div>
      </div>
    `;

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
    document.getElementById("desc").innerText = data.weather[0].main;
    document.getElementById("humidity").innerText = data.main.humidity + "%";
    document.getElementById("wind").innerText = data.wind.speed + " km/h";

    // Set background image
    setBackground(data.name);

  } catch (error) {
    weatherResult.innerHTML = `<p class="text-danger">${error.message}</p>`;
  }
}

// Get image from Unsplash
async function setBackground(city) {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${city}&orientation=landscape&client_id=${unsplashKey}`
    );

    const data = await res.json();

    if (data.results.length > 0) {
      const imageUrl = data.results[0].urls.full;
      document.body.style.backgroundImage = `url('${imageUrl}')`;
    }
  } catch (error) {
    console.log("Image not found");
  }
}
