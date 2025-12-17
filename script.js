const apiKey = "4ed1e9a0680ee1e5558d5d43ee8e6684"; 

const loader = document.getElementById("loader");
const weatherResult = document.getElementById("weatherResult");

// Show loader
function showLoader() {
    loader.style.display = "block";
    weatherResult.classList.remove("show");
}

// Hide loader
function hideLoader() {
    loader.style.display = "none";
    weatherResult.classList.add("show");
}

// Fetch weather by city
function getWeatherByCity(city) {
    showLoader();
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(() => {
            hideLoader();
            alert("City not found!");
        });
}

// Fetch weather by geolocation
function getWeatherByLocation() {
    if (navigator.geolocation) {
        showLoader();
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

            fetch(url)
                .then(response => response.json())
                .then(data => displayWeather(data))
                .catch(() => {
                    hideLoader();
                    alert("Unable to fetch weather!");
                });
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

// Display weather and update background
function displayWeather(data) {
    hideLoader();

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("temperature").innerText = `Temperature: ${data.main.temp} °C`;
    document.getElementById("feelsLike").innerText = `Feels Like: ${data.main.feels_like} °C`;
    document.getElementById("minMax").innerText = `Min: ${data.main.temp_min} °C | Max: ${data.main.temp_max} °C`;
    document.getElementById("condition").innerText = `Condition: ${data.weather[0].description}`;
    document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // Change background smoothly based on weather
    const condition = data.weather[0].main.toLowerCase();
    let bg;
    if(condition.includes("cloud")) {
        bg = "linear-gradient(to bottom, #d7d2cc, #304352)";
    } else if(condition.includes("rain")) {
        bg = "linear-gradient(to bottom, #4e54c8, #8f94fb)";
    } else if(condition.includes("clear")) {
        bg = "linear-gradient(to bottom, #fceabb, #f8b500)";
    } else if(condition.includes("snow")) {
        bg = "linear-gradient(to bottom, #e6e9f0, #eef1f5)";
    } else {
        bg = "linear-gradient(to bottom, #87CEEB, #ffffff)";
    }
    document.body.style.background = bg;
}

// Event listeners
document.getElementById("searchBtn").addEventListener("click", () => {
    const city = document.getElementById("city").value;
    if(city) getWeatherByCity(city);
});

document.getElementById("locationBtn").addEventListener("click", getWeatherByLocation);

function changeBackground(condition) {
    const body = document.getElementById("appBody");

    if (condition.includes("cloud")) {
        body.style.backgroundImage =
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1501630834273-4b5604d2ee31')";
    } 
    else if (condition.includes("rain")) {
        body.style.backgroundImage =
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1503437313881-503a91226402')";
    } 
    else if (condition.includes("clear")) {
        body.style.backgroundImage =
            "linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1502082553048-f009c37129b9')";
    } 
    else {
        body.style.backgroundImage =
            "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1499346030926-9a72daac6c63')";
    }

    body.style.backgroundSize = "cover";
    body.style.backgroundPosition = "center";
}
