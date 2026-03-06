"use strict";
// SUB-TASK 13
// Implement a search page: input + button.
// On submit, fetch data (any public API), show
// 'Loading…', render results, and show an error message on failure.
async function findPhoneNumber(phoneNumber, displayElement) {
    const url = `http://apilayer.net/api/validate?access_key=400f4547c3663ba501365e8e8e84c790&number=${phoneNumber}&country_code=AM&format=1`
    displayElement.textContent = "Loading...";

    try{
        const response = await fetch(url);
            if (!response.ok)
                throw new Error("response not ok")
        
            const data = await response.json();
        if (data["valid"])
            displayElement.textContent = `${data["international_format"]} phone number belongs to ${data["carrier"]}`
        else
            displayElement.textContent = `no such phone number in Armenia`
    } 
    catch {
        displayElement.textContent = `something went wrong, please try again latter`
    }

}

function phoneSearchBtnClicked() {
    const phoneInput = document.getElementById("input-phone");
    const phoneNumber = phoneInput.value;

    const p = document.getElementById("result");
    findPhoneNumber(phoneNumber, p);


    const validationDiv = document.querySelector("#validation");
    validationDiv.appendChild(p);

    phoneInput.value = "";
}


const phoneSearchBtn = document.getElementById("search-phone");
phoneSearchBtn.addEventListener("click", phoneSearchBtnClicked);

// SUB-TASK 14
// Fetch a list (e.g., posts) from a public API and render it as cards. 
// Add a 'Reload' button and show last reload timestamp

function load() {
    const displayPlace = document.querySelector("#cards");
    displayPlace.innerHTML = "";
    const timeDisplay = document.querySelector("#last-reload-time");
    timeDisplay.textContent = "Loading...";

    fetch("https://api.open-meteo.com/v1/forecast?latitude=40.1811&longitude=44.5136&hourly=temperature_2m")
    .then(response => response.json())
    .then((data) => {
        const hourlyData = data.hourly;
        const scale = data.hourly_units.temperature_2m;

        for (let i = 0; i < hourlyData.time.length && i <hourlyData.temperature_2m.length && i < 12; i++) {
            const time = hourlyData.time[i];
            const temperature = hourlyData.temperature_2m[i];
        
            const p = document.createElement("p");
            p.textContent = `weather at ${time} is ${temperature}${scale}`;
            displayPlace.appendChild(p);
        }

        timeDisplay.textContent = `last reload time is ${new Date()}`
    })
    
}

load();

const loadBtn = document.getElementById("reload");
loadBtn.addEventListener("click", load);