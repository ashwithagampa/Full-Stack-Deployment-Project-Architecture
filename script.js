const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

searchBtn.addEventListener(
"click",
getWeather
);

async function getWeather(){

const city =
cityInput.value.trim();

if(city===""){

document.getElementById(
"error"
).innerText =
"Enter city name";

return;

}

try{

const response =
await fetch(

`https://wttr.in/${city}?format=j1`

);

const data =
await response.json();

document.getElementById(
"city"
).innerText = city;

document.getElementById(
"temp"
).innerText =

"Temperature: " +

data.current_condition[0]
.temp_C +

" °C";

document.getElementById(
"humidity"
).innerText =

"Humidity: " +

data.current_condition[0]
.humidity +

"%";

document.getElementById(
"wind"
).innerText =

"Wind Speed: " +

data.current_condition[0]
.windspeedKmph +

" km/h";

document.getElementById(
"condition"
).innerText =

"Condition: " +

data.current_condition[0]
.weatherDesc[0]
.value;

document.getElementById(
"error"
).innerText = "";

}

catch(error){

document.getElementById(
"error"
).innerText =
"Failed to fetch";

}

}