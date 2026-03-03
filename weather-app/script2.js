document.addEventListener('DOMContentLoaded', ()=> {

    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");

    const weatherInfo = document.getElementById('weather-info');
    const cityName = document.getElementById('city-name');

    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');

    const errorMessage = document.getElementById('error-message');

    const API_KEY = "c32b1540e1ba04cd860c3dea04a45155" ; //env variables

    


    getWeatherBtn.addEventListener('click', async ()=> {

        const city = cityInput.value.trim();

        if(!city) return;

        try{

            const weatherData = await fetchWeatherData(city);
            displayWeatherData(weatherData);

        } catch (error) {
            throw new Error("City not found");
        }

    });



    const fetchWeatherData =  async (city) =>{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`; 

        const response = await fetch(url);
        if(!response.ok){
            throw new Error("City not found");
        }

        const data = response.json();
        return data;
    };


    const displayWeatherData = (data) =>{
        const {name, main, weather} = data ;

        weatherInfo.classList.remove("hidden");
        errorMessage.classList.add("hidden");

        cityName.textContent = name;
        temperature.textContent = `temperature : ${main.temp} degrees Celcius`;

        description.textContent = `Weather : ${weather[0]?.description}`
    };

});