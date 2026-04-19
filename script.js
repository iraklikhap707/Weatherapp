const changeLocation = document.getElementById("Changelocation");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const submit = document.getElementById("submit")

changeLocation.addEventListener("click", () => {
    modal.classList.add("open");
})
closeModal.addEventListener("click", () => {
    modal.classList.remove("open");
})
function updateDateTime() {
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',];
    const dayName = days[now.getDay()];

    const timeString = now.toLocaleDateString();
      const timeString1 = now.toLocaleTimeString();

    document.getElementById('date-time').innerHTML = dayName + ' '  + timeString1 + '  '  +  timeString;  
   
}



updateDateTime();

setInterval(updateDateTime, 2000);




// submit.addEventListener("click", () => {
//     modal.classList.replace("open");
// })



async function checkWeather() {
    const select = document.getElementById("cities1");
const selectedValue = select.value;
const apiKey = "33be6e380561b25e361e6308ea17b3df";
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${selectedValue}`;

console.log(selectedValue);

select.addEventListener("change", () => {
    checkWeather(select.value);
});

    const response = await fetch(apiUrl + `&appid=${apiKey}`);
    var data = await response.json();
    console.log(data);
    
        

        document.querySelector(".temp").innerHTML = data.main.temp;
        document.querySelector(".humidity").innerHTML = data.main.humidity;
        document.querySelector(".wind").innerHTML = data.wind.speed;
        document.querySelector(".name").innerHTML = data.name;
        document.querySelector(".country").innerHTML = data.sys.country;
        document.querySelector(".temp1").innerHTML = data.main.temp

       
}
checkWeather();

         