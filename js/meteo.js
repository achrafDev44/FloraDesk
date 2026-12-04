const citySelect = document.getElementById("city-select")
citySelect.addEventListener("change", async function(){
    const ville = citySelect.value;
    if (ville ==="") {
        document.getElementById("weather-error").textContent ="";
        document.getElementById("temperature").textContent ="";
        document.getElementById("wind-speed").textContent="";
        document.getElementById("precipitation").textContent="";
        document.getElementById("weather-advice").textContent="";
        return;

    }
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&countryCode=MA`;
    const response = await fetch(url)
    // convertir la réponse en JSON
    const data = await response.json()
    // veifier si la ville existe
    if (!data.results) {
        document.getElementById("weather-error").textContent = "Ville non trouvé"
    }
    // Récupérer les coordonnées de la ville
    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;
    // Préparer l'URL pour récupérer la météo
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`;

    // Envoyer une requête à l'API Forecast
    const weatherResponse = await fetch(weatherUrl);
    
    // Convertir la réponse météo en objet JavaScript
    const weatherData = await weatherResponse.json();
    
    // Récupérer les données météo actuelles
    const current = weatherData.current;
    
    document.getElementById("temperature").textContent =
        `Température : ${current.temperature_2m} °C`;
    
    document.getElementById("wind-speed").textContent =
        `Vitesse du vent : ${current.wind_speed_10m} km/h`;  
   
    document.getElementById("precipitation").textContent =
        `Précipitations : ${current.precipitation} mm`;  

    let conseil = "Conditions : continuez l'entretien habituel."
    
    if (current.temperature_2m <= 2) {
        conseil = "Protéger les plantes au froid "
    } else if (current.wind_speed_10m >= 40) {
        conseil = "Potéger les jeunes plantes du vent"
    }else if (current.temperature_2m > 20) {
        conseil = "Surveillez l'hydratation des plantes à cause de la chaleur."
    }
    document.getElementById("weather-advice").textContent = conseil;
})

