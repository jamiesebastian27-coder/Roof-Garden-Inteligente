let currentStage = 0;



let selectedPlant = "rosa";



let sensorInterval = null;



let stageInterval = null;



const stages = [



  "Germinación",



  "Crecimiento vegetativo",



  "Floración",



  "Madurez"



];



function createSVGImage(title, plant, stage, flowerColor, size) {



  const svg = `



    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500">



      <rect width="100%" height="100%" fill="#e3f2fd"/>



      <rect x="0" y="390" width="800" height="110" fill="#90caf9"/>



      <rect x="300" y="350" width="200" height="70" rx="15" fill="#8d6e63"/>



      <text x="400" y="50" text-anchor="middle" font-size="34" font-family="Arial" fill="#0d47a1">${title}</text>



      <text x="400" y="90" text-anchor="middle" font-size="24" font-family="Arial" fill="#1565c0">${plant} - ${stage}</text>



      ${size === "small" ? `



        <line x1="400" y1="350" x2="400" y2="290" stroke="#2e7d32" stroke-width="10"/>



        <ellipse cx="375" cy="305" rx="35" ry="18" fill="#43a047"/>



        <ellipse cx="425" cy="305" rx="35" ry="18" fill="#66bb6a"/>



      ` : ""}



      ${size === "medium" ? `



        <line x1="400" y1="350" x2="400" y2="220" stroke="#2e7d32" stroke-width="14"/>



        <ellipse cx="355" cy="280" rx="55" ry="25" fill="#43a047"/>



        <ellipse cx="445" cy="260" rx="55" ry="25" fill="#66bb6a"/>



        <ellipse cx="365" cy="220" rx="45" ry="22" fill="#388e3c"/>



      ` : ""}



      ${size === "bud" ? `



        <line x1="400" y1="350" x2="400" y2="180" stroke="#2e7d32" stroke-width="14"/>



        <ellipse cx="355" cy="280" rx="55" ry="25" fill="#43a047"/>



        <ellipse cx="445" cy="260" rx="55" ry="25" fill="#66bb6a"/>



        <circle cx="400" cy="165" r="35" fill="${flowerColor}"/>



        <circle cx="400" cy="165" r="18" fill="#f8bbd0"/>



      ` : ""}



      ${size === "large" ? `



        <line x1="400" y1="350" x2="400" y2="150" stroke="#2e7d32" stroke-width="16"/>



        <ellipse cx="345" cy="280" rx="60" ry="28" fill="#43a047"/>



        <ellipse cx="455" cy="250" rx="60" ry="28" fill="#66bb6a"/>



        <circle cx="400" cy="130" r="60" fill="${flowerColor}"/>



        <circle cx="400" cy="130" r="30" fill="#ffeb3b"/>



      ` : ""}



    </svg>



  `;



  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);



}



const plantData = {



  rosa: {



    images: [



      createSVGImage("Cultivo Hidropónico", "Rosa", "Germinación", "#f06292", "small"),



      createSVGImage("Cultivo Hidropónico", "Rosa", "Crecimiento vegetativo", "#f06292", "medium"),



      createSVGImage("Cultivo Hidropónico", "Rosa", "Floración", "#e91e63", "bud"),



      createSVGImage("Cultivo Hidropónico", "Rosa", "Madurez", "#c2185b", "large")



    ],



    info: [



      "Brote pequeño de rosa, color verde claro y tamaño reducido.",



      "Planta de rosa con hojas verdes y tallo en desarrollo.",



      "Rosa con botón floral en formación.",



      "Rosa madura con flor abierta, color intenso y mayor tamaño."



    ],



    nutrients: [



      "Agua limpia con baja concentración de nutrientes.",



      "Nitrógeno, calcio y magnesio para fortalecer tallo y hojas.",



      "Fósforo y potasio para estimular la floración.",



      "Potasio, calcio y micronutrientes para mantener color y tamaño."



    ]



  },



  girasol: {



    images: [



      createSVGImage("Cultivo Hidropónico", "Girasol", "Germinación", "#ffeb3b", "small"),



      createSVGImage("Cultivo Hidropónico", "Girasol", "Crecimiento vegetativo", "#ffeb3b", "medium"),



      createSVGImage("Cultivo Hidropónico", "Girasol", "Floración", "#fbc02d", "bud"),



      createSVGImage("Cultivo Hidropónico", "Girasol", "Madurez", "#f9a825", "large")



    ],



    info: [



      "Brote pequeño de girasol, color verde claro y tamaño reducido.",



      "Girasol con tallo en crecimiento y hojas grandes.",



      "Girasol con botón floral amarillo en desarrollo.",



      "Girasol maduro con flor amarilla abierta y tallo firme."



    ],



    nutrients: [



      "Agua limpia con baja concentración de nutrientes.",



      "Nitrógeno y calcio para desarrollar hojas y tallo.",



      "Fósforo y potasio para apoyar la formación de la flor.",



      "Potasio y micronutrientes para conservar tamaño, color y resistencia."



    ]



  }



};



function startSystem() {



  const userName = document.getElementById("userName").value.trim();



  selectedPlant = document.getElementById("plantSelect").value;



  if (userName === "") {



    alert("Por favor escribe tu nombre.");



    return;



  }



  clearInterval(sensorInterval);



  clearInterval(stageInterval);



  sensorInterval = null;



  stageInterval = null;



  currentStage = 0;



  document.getElementById("welcomeText").textContent =



    "Hola " + userName + ", estás monitoreando un cultivo de " + selectedPlant + ".";



  updateSensors();



  updatePlantInfo();



  document.getElementById("sensorModeText").textContent =



    "Modo actual: manual. Presiona monitoreo manual para nuevos datos.";



  document.getElementById("stageModeText").textContent =



    "Modo actual: manual. Presiona cambiar etapa manual para avanzar.";



}



function manualSensorMode() {



  clearInterval(sensorInterval);



  sensorInterval = null;



  updateSensors();



  document.getElementById("sensorModeText").textContent =



    "Modo actual: manual. Cada clic muestra temperatura y humedad diferentes.";



}



function automaticSensorMode() {



  clearInterval(sensorInterval);



  updateSensors();



  sensorInterval = setInterval(function() {



    updateSensors();



  }, 5000);



  document.getElementById("sensorModeText").textContent =



    "Modo actual: automático. La temperatura y humedad se actualizan cada 5 segundos.";



}



function manualStageMode() {



  clearInterval(stageInterval);



  stageInterval = null;



  nextStage();



  document.getElementById("stageModeText").textContent =



    "Modo actual: manual. La etapa cambia solo cuando presionas el botón.";



}



function automaticStageMode() {



  clearInterval(stageInterval);



  nextStage();



  stageInterval = setInterval(function() {



    nextStage();



  }, 5000);



  document.getElementById("stageModeText").textContent =



    "Modo actual: automático. La etapa cambia cada 5 segundos.";



}



function updateSensors() {



  let temperature = Math.floor(Math.random() * 12) + 18;



  let humidity = Math.floor(Math.random() * 40) + 45;



  document.getElementById("temperature").textContent = temperature + " °C";



  document.getElementById("humidity").textContent = humidity + " %";



  checkTemperature(temperature);



  checkHumidity(humidity);



}



function checkTemperature(temp) {



  const status = document.getElementById("tempStatus");



  if (temp >= 20 && temp <= 26) {



    status.textContent = "Temperatura ideal";



    status.className = "normal";



  } else if ((temp >= 18 && temp < 20) || (temp > 26 && temp <= 29)) {



    status.textContent = "Temperatura aceptable";



    status.className = "warning";



  } else {



    status.textContent = "Temperatura fuera de rango";



    status.className = "danger";



  }



}



function checkHumidity(hum) {



  const status = document.getElementById("humStatus");



  if (hum >= 55 && hum <= 75) {



    status.textContent = "Humedad ideal";



    status.className = "normal";



  } else if ((hum >= 45 && hum < 55) || (hum > 75 && hum <= 85)) {



    status.textContent = "Humedad aceptable";



    status.className = "warning";



  } else {



    status.textContent = "Humedad fuera de rango";



    status.className = "danger";



  }



}



function nextStage() {



  currentStage++;



  if (currentStage >= stages.length) {



    currentStage = 0;



  }



  updatePlantInfo();



}



function updatePlantInfo() {



  const image = document.getElementById("plantImage");



  document.getElementById("growthStage").textContent = stages[currentStage];



  document.getElementById("plantInfo").textContent =



    plantData[selectedPlant].info[currentStage];



  document.getElementById("nutrients").textContent =



    plantData[selectedPlant].nutrients[currentStage];



  image.src = plantData[selectedPlant].images[currentStage];



  image.alt = selectedPlant + " en etapa de " + stages[currentStage];



  document.getElementById("imageCheck").textContent =



    "Imagen verificada: " + selectedPlant + " - " + stages[currentStage];



}

