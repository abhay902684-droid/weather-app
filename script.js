document.addEventListener('DOMContentLoaded',() => {
    const cityinp = document.getElementById("city-input");
    const getbtn = document.getElementById("get-weather-btn");
    const weatherinfo = document.getElementById("weather-info");
    const cityname= document.getElementById("city-name");
    const temp = document.getElementById("temperature");
    const pressureDisplay = document.getElementById("pressure");
    const descript = document.getElementById("description");
    const errmsg = document.getElementById("error-message");
    const API_KEY = "0ad9ef95c2be1a1d4dcd3cc54e5020bf" ;

    getbtn.addEventListener('click', async ()=>{
        const city = cityinp.value.trim()
        if(!city) return

        try {
            const weatherdata = await fetchweatherdata(city);
            displayweatherdata(weatherdata);

        } catch (error) {
            showerror()
        }

    })

    async function fetchweatherdata(city){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

        const response = await fetch(url);
        console.log(typeof response);
        console.log("res" , response);
        
        if(!response.ok){
            throw new Error("City not found.");
        }
        const data = await response.json();
        return data;
    }
    function displayweatherdata(data){
        console.log(data);
        const {name , weather , main }= data;
        cityname.textContent = `City : ${name}`;
        temp.textContent = `Temperature : ${main.temp}`;
        pressureDisplay.textContent = `Pressure : ${main.pressure}`;
        descript.textContent = `Description : ${weather[0].description}`;

        //removing hidden class
        weatherinfo.classList.remove("hidden");
        errmsg.classList.add("hidden");

    }

    function showerror(){
        weatherinfo.classList.add("hidden");
        errmsg.classList.remove("hidden");
    }

});