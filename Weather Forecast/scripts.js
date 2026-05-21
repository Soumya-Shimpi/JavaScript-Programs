const apiKey = "725c3b8d8833b5e677c4966e9ba544e1";

async function getWeather(){

    const city =
    document.getElementById("cityInput").value;

    if(city === ""){
        alert("Please enter city name");
        return;
    }

    const apiURL =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(apiURL);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        // Temperature
        document.getElementById("temp").innerHTML =
        `${Math.round(data.main.temp)}°C`;

        // Condition
        document.getElementById("condition").innerHTML =
        data.weather[0].main;

        // City
        document.getElementById("city").innerHTML =
        `${data.name}, ${data.sys.country}`;

        // Humidity
        document.getElementById("humidity").innerHTML =
        `${data.main.humidity}%`;

        // Wind
        document.getElementById("wind").innerHTML =
        `${data.wind.speed} km/h`;

        // Feels Like
        document.getElementById("feels").innerHTML =
        `${Math.round(data.main.feels_like)}°C`;

        // Visibility
        document.getElementById("visibility").innerHTML =
        `${data.visibility / 1000} km`;

        // Weather Icons

        const weatherMain = data.weather[0].main;

        const weatherIcon =
        document.getElementById("weatherIcon");

        if(weatherMain === "Clouds"){
            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/414/414825.png";
        }

        else if(weatherMain === "Rain"){
            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
        }

        else if(weatherMain === "Clear"){
            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/869/869869.png";
        }

        else if(weatherMain === "Snow"){
            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/642/642102.png";
        }

        else{
            weatherIcon.src =
            "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";
        }

    }

    catch(error){

        alert(error.message);
    }
}