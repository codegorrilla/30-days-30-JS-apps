import { gsap } from "gsap";

//constants
const apiKey = "bbc9fc99df9f7307aac0e42527379b65";
const apiURL =
	"https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const errorMsg = document.querySelector(".error");
const weatherDetail = document.querySelector(".weather");

//displaying weather data
async function checkWeather(cityName) {
	try {
		const response = await fetch(apiURL + cityName + `&appid=${apiKey}`);

		if (!response.ok) {
			// in case of a request
			animHide(weatherDetail);
			animDisplay(errorMsg);
			weatherDetail.style.paddingBottom = 0;

			throw new Error(`HTTP error! status code: ${response.status}`);
		} else {
			const data = await response.json();
			console.log(data);

			document.querySelector(".temp").innerHTML =
				Math.round(data.main.temp) + "°C";
			document.querySelector(".city").innerHTML = data.name;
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

			animHide(errorMsg);
			animDisplay(weatherDetail);
			weatherDetail.style.paddingBottom = "16px";
		}
	} catch (error) {
		console.error("Error fetching data: ", error);
	}
}

//show block
const animDisplay = (param) => {
	gsap.to(param, {
		autoAlpha: 1,
		height: "100%",
		ease: "power2.inOut",
		duration: 0.3,
		onComplete: () => {
			console.log("animated");
		},
	});
};

//hide block
const animHide = (param) => {
	gsap.to(param, {
		autoAlpha: 0,
		height: 0,
		ease: "power2.out",
		duration: 0.3,
		onComplete: () => {
			console.log("animated out");
		},
	});
};

searchBtn.addEventListener("click", () => {
	checkWeather(searchBox.value);

	if (searchBox.value.trim() === "") {
		//in case if the input field is blank
		errorMsg.innerHTML = "<p>You must enter a city name</p>";
	} else {
		errorMsg.innerHTML = "<p>Invalid city name</p>";
	}
});
