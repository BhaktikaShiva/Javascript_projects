const apiKey = "9570f6b84759ba8e7dfd4185472c1959";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if(response.status === "404"){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    else{
        var data = await response.json();
        console.log(data);

       document.querySelector(".city").innerHTML = data.name;
       document.querySelector(".temp").innerHTML = Math.round(data.main.temp);
       document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
       document.querySelector(".wind").innerHTML = data.wind.speed + "km/hr";

       if(data.weather[0].main === "Clouds"){
        weatherIcon.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSJTJyRy6Z6OrsCTzIX_Ue_5S5N_9KksrUvyoyM7PxUw&s=10";
       }
       else if(data.weather[0].main === "Clear"){
        weatherIcon.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBPQ4o2EQiSddQp-sqM9-DKofQ3ClDNH34u9w4W804JQ&s=10";
       }
       else if(data.weather[0].main === "Rain"){
        weatherIcon.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdMo_7O-RCczper_Qg1zyP4wx1ENTAyUMs4S1KrHRzBA&s=10";
       }
       else if(data.weather[0].main === "Drizzle"){
        weatherIcon.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzkau4JKmWmIIY2Mrfd3sNG2POXySW1Mc3deq-sMgArA&s=10";
       }
       else if(data.weather[0].main === "Mist"){
        weatherIcon.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1gXCbB4T6cSvq1_BGN7ZpOb39JDYv67NSCqD1BFjCTQ&s=10";
       }
       else if(data.weather[0].main === "Smoke"){
        weatherIcon.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1gXCbB4T6cSvq1_BGN7ZpOb39JDYv67NSCqD1BFjCTQ&s=10";
       }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
    }


searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
})