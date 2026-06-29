const apiKey = "91e5480e658248bdaac112444262906";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

async function getWeather(city) {

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        displayWeather(data);

        document.getElementById("error").textContent = "";

    } catch (error) {

        document.getElementById("weatherCard").style.display = "none";
        document.getElementById("error").textContent = error.message;

    }

}

function displayWeather(data) {

    document.getElementById("weatherCard").style.display = "block";

    document.getElementById("cityName").textContent =
        `${data.location.name}, ${data.location.country}`;

    document.getElementById("weatherIcon").src =
        "https:" + data.current.condition.icon;

    document.getElementById("weatherIcon").alt =
        data.current.condition.text;

    document.getElementById("temp").textContent =
        data.current.temp_c + " °C";

    document.getElementById("humidity").textContent =
        data.current.humidity + "%";

    document.getElementById("wind").textContent =
        data.current.wind_kph + " km/h";

    document.getElementById("description").textContent =
        data.current.condition.text;
}