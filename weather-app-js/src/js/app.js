import { gsap } from "./node_modules/gsap/index.js";

gsap.set(document.body, {
	backgroundColor: "#fff",
});

const apiKey = "bbc9fc99df9f7307aac0e42527379b65";
const apiUrl =
	"https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

//function to fetch weather data from API
async function checkWeather(city) {
	const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

	if (response.status == 404) {
		document.querySelector(".error").style.display = "block";
		document.querySelector(".weather").style.display = "none";
	} else {
		const data = await response.json();

		//console.log(data);

		document.querySelector(".city").innerHTML = data.name;
		document.querySelector(".temp").innerHTML =
			Math.round(data.main.temp) + "°C";
		document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
		document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

		if (data.weather[0].main == "Clouds") {
			weatherIcon.src = "img/wi-cloudy.svg";
		} else if (data.weather[0].main == "Haze") {
			weatherIcon.src = "img/wi-day-haze.svg";
		} else if (data.weather[0].main == "Clear") {
			weatherIcon.src = "img/wi-day-sunny.svg";
		} else if (data.weather[0].main == "Rain") {
			weatherIcon.src = "img/wi-rain.svg";
		} else if (data.weather[0].main == "Drizzle") {
			weatherIcon.src = "img/wi-raindrop.svg";
		} else if (data.weather[0].main == "Mist") {
			weatherIcon.src = "img/wi-smoke.svg";
		}

		document.querySelector(".error").style.display = "none";
		document.querySelector(".weather").style.display = "block";
	}
}

//CTA trigger
searchBtn.addEventListener("click", () => {
	checkWeather(searchBox.value);
});
