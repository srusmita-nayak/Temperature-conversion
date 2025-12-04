function convertTemp() {
    let temp = document.getElementById("tempInput").value;
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");
    let body = document.getElementById("body");

    if (temp === "") {
        result.innerHTML = "Please enter a temperature.";
        return;
    }

    temp = parseFloat(temp);

    let output;
    let tempInCelsius;

    if (unit === "celsius") {
        output = (temp * 9 / 5) + 32;
        tempInCelsius = temp;
        result.innerHTML = `${temp}°C = ${output.toFixed(2)}°F`;
    } 
    else if (unit === "fahrenheit") {
        output = (temp - 32) * 5 / 9;
        tempInCelsius = output;
        result.innerHTML = `${temp}°F = ${output.toFixed(2)}°C`;
    }
    else if (unit === "kelvin") {
        output = temp + 273.15;
        tempInCelsius = temp;
        result.innerHTML = `${temp}°C = ${output.toFixed(2)}K`;
    }

    // Remove old classes
    body.classList.remove("hot-bg", "cold-bg", "rain-bg", "normal-bg");

    // Apply new background color
    if (tempInCelsius > 30) {
        body.classList.add("hot-bg");
    } 
    else if (tempInCelsius < 10) {
        body.classList.add("cold-bg");
    } 
    else if (tempInCelsius <= 20) {
        body.classList.add("rain-bg");
    } 
    else {
        body.classList.add("normal-bg");
    }
}

