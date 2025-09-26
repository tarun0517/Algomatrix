// Navigation History Management
let navigationHistory = [];
let currentScreen = 'homeScreen';

// Language translations
const translations = {
    en: {
        welcomeTitle: "Welcome to AgriAI",
        welcomeSubtitle: "Your AI-powered agricultural decision support system",
        soilAnalysisTitle: "Soil Analysis",
        soilAnalysisDesc: "Check soil properties and get recommendations",
        weatherTitle: "Weather Forecast",
        weatherDesc: "Get weather updates and farming advice",
        cropRecommendationTitle: "Crop Recommendations",
        cropRecommendationDesc: "AI-powered crop selection guidance",
        diseaseDetectionTitle: "Disease Detection",
        diseaseDetectionDesc: "Identify crop diseases from images",
        chatAssistantTitle: "Chat Assistant",
        chatAssistantDesc: "Ask farming questions to our AI",
        marketPricesTitle: "Market Prices",
        marketPricesDesc: "Real-time crop prices and trends",
        voiceButtonText: "Voice Assistant",
        soilScreenTitle: "Soil Analysis",
        locationLabel: "Location:",
        analyzeSoilBtn: "Analyze Soil",
        soilResultsTitle: "Soil Analysis Results",
        phLabel: "pH Level",
        moistureLabel: "Moisture",
        nitrogenLabel: "Nitrogen",
        phosphorusLabel: "Phosphorus",
        potassiumLabel: "Potassium",
        recommendationsTitle: "Recommendations",
        weatherScreenTitle: "Weather Forecast",
        weatherLocationLabel: "Location:",
        getWeatherBtn: "Get Weather",
        currentWeatherTitle: "Current Weather",
        humidityText: "Humidity:",
        windText: "Wind:",
        forecastTitle: "5-Day Forecast",
        farmingAdviceTitle: "Farming Advice",
        cropScreenTitle: "Crop Recommendations",
        cropLocationLabel: "Location:",
        seasonLabel: "Season:",
        springOption: "Spring",
        summerOption: "Summer",
        monsoonOption: "Monsoon",
        winterOption: "Winter",
        getCropRecommendationsBtn: "Get Recommendations",
        cropResultsTitle: "Recommended Crops",
        diseaseScreenTitle: "Disease Detection",
        uploadText: "Drag & drop an image or click to select",
        selectImageBtn: "Select Image",
        diseaseAnalysisTitle: "Analysis Results",
        treatmentTitle: "Treatment Recommendations",
        chatScreenTitle: "Chat Assistant",
        welcomeChatMessage: "Hello! I'm your AI farming assistant. Ask me anything about agriculture, crops, or farming techniques.",
        sendChatBtn: "Send",
        marketScreenTitle: "Market Prices",
        marketLocationLabel: "Market Location:",
        getMarketPricesBtn: "Get Prices",
        marketResultsTitle: "Current Market Prices",
        marketInsightsTitle: "Market Insights",
        loadingText: "Processing..."
    },
    hi: {
        welcomeTitle: "AgriAI में आपका स्वागत है",
        welcomeSubtitle: "आपका AI-संचालित कृषि निर्णय सहायता प्रणाली",
        soilAnalysisTitle: "मिट्टी विश्लेषण",
        soilAnalysisDesc: "मिट्टी के गुणों की जांच करें और सिफारिशें प्राप्त करें",
        weatherTitle: "मौसम पूर्वानुमान",
        weatherDesc: "मौसम अपडेट और खेती की सलाह प्राप्त करें",
        cropRecommendationTitle: "फसल सिफारिशें",
        cropRecommendationDesc: "AI-संचालित फसल चयन मार्गदर्शन",
        diseaseDetectionTitle: "रोग का पता लगाना",
        diseaseDetectionDesc: "छवियों से फसल रोगों की पहचान करें",
        chatAssistantTitle: "चैट सहायक",
        chatAssistantDesc: "हमारे AI से खेती के सवाल पूछें",
        marketPricesTitle: "बाजार मूल्य",
        marketPricesDesc: "वास्तविक समय फसल मूल्य और रुझान",
        voiceButtonText: "आवाज सहायक",
        soilScreenTitle: "मिट्टी विश्लेषण",
        locationLabel: "स्थान:",
        analyzeSoilBtn: "मिट्टी का विश्लेषण करें",
        soilResultsTitle: "मिट्टी विश्लेषण परिणाम",
        phLabel: "pH स्तर",
        moistureLabel: "नमी",
        nitrogenLabel: "नाइट्रोजन",
        phosphorusLabel: "फास्फोरस",
        potassiumLabel: "पोटेशियम",
        recommendationsTitle: "सिफारिशें",
        weatherScreenTitle: "मौसम पूर्वानुमान",
        weatherLocationLabel: "स्थान:",
        getWeatherBtn: "मौसम प्राप्त करें",
        currentWeatherTitle: "वर्तमान मौसम",
        humidityText: "आर्द्रता:",
        windText: "हवा:",
        forecastTitle: "5-दिन पूर्वानुमान",
        farmingAdviceTitle: "खेती की सलाह",
        cropScreenTitle: "फसल सिफारिशें",
        cropLocationLabel: "स्थान:",
        seasonLabel: "मौसम:",
        springOption: "वसंत",
        summerOption: "गर्मी",
        monsoonOption: "मानसून",
        winterOption: "सर्दी",
        getCropRecommendationsBtn: "सिफारिशें प्राप्त करें",
        cropResultsTitle: "सुझाई गई फसलें",
        diseaseScreenTitle: "रोग का पता लगाना",
        uploadText: "एक छवि खींचें और छोड़ें या चुनने के लिए क्लिक करें",
        selectImageBtn: "छवि चुनें",
        diseaseAnalysisTitle: "विश्लेषण परिणाम",
        treatmentTitle: "उपचार सिफारिशें",
        chatScreenTitle: "चैट सहायक",
        welcomeChatMessage: "नमस्ते! मैं आपका AI खेती सहायक हूं। कृषि, फसलों या खेती की तकनीकों के बारे में कुछ भी पूछें।",
        sendChatBtn: "भेजें",
        marketScreenTitle: "बाजार मूल्य",
        marketLocationLabel: "बाजार स्थान:",
        getMarketPricesBtn: "मूल्य प्राप्त करें",
        marketResultsTitle: "वर्तमान बाजार मूल्य",
        marketInsightsTitle: "बाजार अंतर्दृष्टि",
        loadingText: "प्रसंस्करण..."
    },
    es: {
        welcomeTitle: "Bienvenido a AgriAI",
        welcomeSubtitle: "Su sistema de apoyo a la decisión agrícola impulsado por IA",
        soilAnalysisTitle: "Análisis del Suelo",
        soilAnalysisDesc: "Verifique las propiedades del suelo y obtenga recomendaciones",
        weatherTitle: "Pronóstico del Tiempo",
        weatherDesc: "Obtenga actualizaciones meteorológicas y consejos agrícolas",
        cropRecommendationTitle: "Recomendaciones de Cultivos",
        cropRecommendationDesc: "Orientación de selección de cultivos impulsada por IA",
        diseaseDetectionTitle: "Detección de Enfermedades",
        diseaseDetectionDesc: "Identifique enfermedades de cultivos a partir de imágenes",
        chatAssistantTitle: "Asistente de Chat",
        chatAssistantDesc: "Haga preguntas sobre agricultura a nuestra IA",
        marketPricesTitle: "Precios de Mercado",
        marketPricesDesc: "Precios y tendencias de cultivos en tiempo real",
        voiceButtonText: "Asistente de Voz",
        soilScreenTitle: "Análisis del Suelo",
        locationLabel: "Ubicación:",
        analyzeSoilBtn: "Analizar Suelo",
        soilResultsTitle: "Resultados del Análisis del Suelo",
        phLabel: "Nivel de pH",
        moistureLabel: "Humedad",
        nitrogenLabel: "Nitrógeno",
        phosphorusLabel: "Fósforo",
        potassiumLabel: "Potasio",
        recommendationsTitle: "Recomendaciones",
        weatherScreenTitle: "Pronóstico del Tiempo",
        weatherLocationLabel: "Ubicación:",
        getWeatherBtn: "Obtener Tiempo",
        currentWeatherTitle: "Tiempo Actual",
        humidityText: "Humedad:",
        windText: "Viento:",
        forecastTitle: "Pronóstico de 5 Días",
        farmingAdviceTitle: "Consejos Agrícolas",
        cropScreenTitle: "Recomendaciones de Cultivos",
        cropLocationLabel: "Ubicación:",
        seasonLabel: "Temporada:",
        springOption: "Primavera",
        summerOption: "Verano",
        monsoonOption: "Monzón",
        winterOption: "Invierno",
        getCropRecommendationsBtn: "Obtener Recomendaciones",
        cropResultsTitle: "Cultivos Recomendados",
        diseaseScreenTitle: "Detección de Enfermedades",
        uploadText: "Arrastra y suelta una imagen o haz clic para seleccionar",
        selectImageBtn: "Seleccionar Imagen",
        diseaseAnalysisTitle: "Resultados del Análisis",
        treatmentTitle: "Recomendaciones de Tratamiento",
        chatScreenTitle: "Asistente de Chat",
        welcomeChatMessage: "¡Hola! Soy tu asistente agrícola de IA. Pregúntame cualquier cosa sobre agricultura, cultivos o técnicas de cultivo.",
        sendChatBtn: "Enviar",
        marketScreenTitle: "Precios de Mercado",
        marketLocationLabel: "Ubicación del Mercado:",
        getMarketPricesBtn: "Obtener Precios",
        marketResultsTitle: "Precios Actuales del Mercado",
        marketInsightsTitle: "Perspectivas del Mercado",
        loadingText: "Procesando..."
    }
};

let currentLanguage = 'en';

// Navigation Functions
function showScreen(screenId) {
    // Add current screen to history if it's not already the same
    if (currentScreen !== screenId) {
        navigationHistory.push(currentScreen);
    }
    
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        currentScreen = screenId;
    }
    
    // Show/hide back button
    updateBackButton();
}

function navigateBack() {
    if (navigationHistory.length > 0) {
        const previousScreen = navigationHistory.pop();
        
        // Hide all screens
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => screen.classList.remove('active'));
        
        // Show previous screen
        const targetScreen = document.getElementById(previousScreen);
        if (targetScreen) {
            targetScreen.classList.add('active');
            currentScreen = previousScreen;
        }
        
        // Update back button visibility
        updateBackButton();
    }
}

function updateBackButton() {
    const backButton = document.getElementById('backButton');
    if (currentScreen === 'homeScreen' || navigationHistory.length === 0) {
        backButton.classList.add('hidden');
    } else {
        backButton.classList.remove('hidden');
    }
}

// Language Functions
function changeLanguage(lang) {
    currentLanguage = lang;
    updateLanguage();
    
    // Store language preference
    localStorage.setItem('agriAI_language', lang);
}

function updateLanguage() {
    const elements = document.querySelectorAll('[id]');
    elements.forEach(element => {
        const key = element.id;
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            if (element.tagName === 'INPUT' && element.type !== 'file') {
                element.placeholder = translations[currentLanguage][key];
            } else if (element.tagName === 'OPTION') {
                element.textContent = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
}

// Loading Functions
function showLoading(message = 'Processing...') {
    const overlay = document.getElementById('loadingOverlay');
    const loadingText = document.getElementById('loadingText');
    loadingText.textContent = translations[currentLanguage].loadingText || message;
    overlay.classList.remove('hidden');
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.add('hidden');
}

// Soil Analysis Functions
async function analyzeSoil() {
    const location = document.getElementById('locationInput').value.trim();
    
    if (!location) {
        alert('Please enter a location');
        return;
    }
    
    showLoading();
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock soil data
    const soilData = generateMockSoilData();
    displaySoilResults(soilData);
    
    hideLoading();
}

function generateMockSoilData() {
    return {
        ph: (Math.random() * 4 + 5.5).toFixed(1), // 5.5-9.5
        moisture: (Math.random() * 40 + 30).toFixed(1), // 30-70%
        nitrogen: (Math.random() * 50 + 25).toFixed(0), // 25-75 mg/kg
        phosphorus: (Math.random() * 30 + 15).toFixed(0), // 15-45 mg/kg
        potassium: (Math.random() * 100 + 100).toFixed(0) // 100-200 mg/kg
    };
}

function displaySoilResults(data) {
    document.getElementById('phValue').textContent = data.ph;
    document.getElementById('moistureValue').textContent = data.moisture + '%';
    document.getElementById('nitrogenValue').textContent = data.nitrogen + ' mg/kg';
    document.getElementById('phosphorusValue').textContent = data.phosphorus + ' mg/kg';
    document.getElementById('potassiumValue').textContent = data.potassium + ' mg/kg';
    
    // Set status colors
    setMetricStatus('phStatus', parseFloat(data.ph), 6.0, 7.5);
    setMetricStatus('moistureStatus', parseFloat(data.moisture), 40, 60);
    setMetricStatus('nitrogenStatus', parseFloat(data.nitrogen), 40, 60);
    setMetricStatus('phosphorusStatus', parseFloat(data.phosphorus), 25, 35);
    setMetricStatus('potassiumStatus', parseFloat(data.potassium), 120, 180);
    
    // Generate recommendations
    const recommendations = generateSoilRecommendations(data);
    displayRecommendations('soilRecommendations', recommendations);
    
    document.getElementById('soilResults').classList.remove('hidden');
}

function setMetricStatus(elementId, value, goodMin, goodMax) {
    const element = document.getElementById(elementId);
    if (value >= goodMin && value <= goodMax) {
        element.textContent = 'Good';
        element.className = 'metric-status good';
    } else if (value >= goodMin * 0.8 && value <= goodMax * 1.2) {
        element.textContent = 'Moderate';
        element.className = 'metric-status moderate';
    } else {
        element.textContent = 'Poor';
        element.className = 'metric-status poor';
    }
}

function generateSoilRecommendations(data) {
    const recommendations = [];
    
    if (parseFloat(data.ph) < 6.0) {
        recommendations.push('Add lime to increase soil pH');
    } else if (parseFloat(data.ph) > 7.5) {
        recommendations.push('Add sulfur or organic matter to lower pH');
    }
    
    if (parseFloat(data.moisture) < 40) {
        recommendations.push('Increase irrigation frequency');
    } else if (parseFloat(data.moisture) > 60) {
        recommendations.push('Improve drainage to prevent waterlogging');
    }
    
    if (parseFloat(data.nitrogen) < 40) {
        recommendations.push('Apply nitrogen-rich fertilizer');
    }
    
    if (parseFloat(data.phosphorus) < 25) {
        recommendations.push('Add phosphorus fertilizer');
    }
    
    if (parseFloat(data.potassium) < 120) {
        recommendations.push('Apply potassium fertilizer');
    }
    
    if (recommendations.length === 0) {
        recommendations.push('Soil conditions are optimal for most crops');
    }
    
    return recommendations;
}

// Weather Functions
async function getWeatherForecast() {
    const location = document.getElementById('weatherLocationInput').value.trim();
    
    if (!location) {
        alert('Please enter a location');
        return;
    }
    
    showLoading();
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate mock weather data
    const weatherData = generateMockWeatherData();
    displayWeatherResults(weatherData);
    
    hideLoading();
}

function generateMockWeatherData() {
    const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'];
    const icons = ['☀️', '☁️', '🌧️', '⛅'];
    
    const currentCondition = Math.floor(Math.random() * conditions.length);
    
    return {
        current: {
            temp: Math.floor(Math.random() * 20 + 15), // 15-35°C
            condition: conditions[currentCondition],
            icon: icons[currentCondition],
            humidity: Math.floor(Math.random() * 40 + 40), // 40-80%
            wind: Math.floor(Math.random() * 15 + 5) // 5-20 km/h
        },
        forecast: Array.from({length: 5}, (_, i) => {
            const conditionIndex = Math.floor(Math.random() * conditions.length);
            return {
                day: ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5'][i],
                icon: icons[conditionIndex],
                temp: Math.floor(Math.random() * 20 + 15)
            };
        })
    };
}

function displayWeatherResults(data) {
    // Current weather
    document.getElementById('currentTemp').textContent = data.current.temp + '°C';
    document.getElementById('currentDesc').textContent = data.current.condition;
    document.getElementById('currentWeatherIcon').textContent = data.current.icon;
    document.getElementById('currentHumidity').textContent = data.current.humidity + '%';
    document.getElementById('currentWind').textContent = data.current.wind + ' km/h';
    
    // Forecast
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';
    
    data.forecast.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'forecast-day';
        dayElement.innerHTML = `
            <div class="forecast-day-name">${day.day}</div>
            <div class="forecast-icon">${day.icon}</div>
            <div class="forecast-temp">${day.temp}°C</div>
        `;
        forecastContainer.appendChild(dayElement);
    });
    
    // Generate farming advice
    const advice = generateWeatherAdvice(data);
    displayRecommendations('weatherAdvice', advice);
    
    document.getElementById('weatherResults').classList.remove('hidden');
}

function generateWeatherAdvice(data) {
    const advice = [];
    
    if (data.current.condition === 'Rainy') {
        advice.push('Avoid field operations due to wet conditions');
        advice.push('Good time for indoor farm maintenance');
    } else if (data.current.condition === 'Sunny') {
        advice.push('Excellent conditions for harvesting');
        advice.push('Monitor irrigation needs closely');
    }
    
    if (data.current.temp > 30) {
        advice.push('High temperature - ensure adequate water supply');
    } else if (data.current.temp < 20) {
        advice.push('Cool weather - consider frost protection');
    }
    
    if (data.current.humidity > 70) {
        advice.push('High humidity - monitor for fungal diseases');
    }
    
    return advice;
}

// Crop Recommendation Functions
async function getCropRecommendations() {
    const location = document.getElementById('cropLocationInput').value.trim();
    const season = document.getElementById('seasonSelect').value;
    
    if (!location) {
        alert('Please enter a location');
        return;
    }
    
    showLoading();
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock crop recommendations
    const crops = generateMockCropRecommendations(season);
    displayCropRecommendations(crops);
    
    hideLoading();
}

function generateMockCropRecommendations(season) {
    const cropDatabase = {
        spring: [
            { name: 'Wheat', yield: '3.5 tons/ha', profit: '$1,200/ha', sustainability: 85, description: 'Excellent choice for spring planting with good market demand.' },
            { name: 'Barley', yield: '2.8 tons/ha', profit: '$900/ha', sustainability: 78, description: 'Drought-resistant crop suitable for various soil types.' },
            { name: 'Peas', yield: '2.2 tons/ha', profit: '$1,100/ha', sustainability: 92, description: 'Nitrogen-fixing legume that improves soil health.' }
        ],
        summer: [
            { name: 'Corn', yield: '8.5 tons/ha', profit: '$1,800/ha', sustainability: 72, description: 'High-yield crop with strong market demand.' },
            { name: 'Soybeans', yield: '3.2 tons/ha', profit: '$1,400/ha', sustainability: 88, description: 'Protein-rich crop with excellent sustainability profile.' },
            { name: 'Sunflower', yield: '2.1 tons/ha', profit: '$1,000/ha', sustainability: 81, description: 'Oil crop with good drought tolerance.' }
        ],
        monsoon: [
            { name: 'Rice', yield: '5.5 tons/ha', profit: '$1,600/ha', sustainability: 76, description: 'Staple crop ideal for monsoon season cultivation.' },
            { name: 'Cotton', yield: '1.8 tons/ha', profit: '$2,200/ha', sustainability: 68, description: 'High-value fiber crop with good profitability.' },
            { name: 'Sugarcane', yield: '75 tons/ha', profit: '$2,800/ha', sustainability: 74, description: 'Long-duration crop with high returns.' }
        ],
        winter: [
            { name: 'Mustard', yield: '1.5 tons/ha', profit: '$800/ha', sustainability: 83, description: 'Oil seed crop suitable for winter cultivation.' },
            { name: 'Chickpea', yield: '2.0 tons/ha', profit: '$1,300/ha', sustainability: 91, description: 'Protein-rich legume with soil improvement benefits.' },
            { name: 'Potato', yield: '25 tons/ha', profit: '$2,000/ha', sustainability: 79, description: 'High-value vegetable crop with good storage potential.' }
        ]
    };
    
    return cropDatabase[season] || cropDatabase.spring;
}

function displayCropRecommendations(crops) {
    const container = document.getElementById('cropRecommendations');
    container.innerHTML = '';
    
    crops.forEach(crop => {
        const cropCard = document.createElement('div');
        cropCard.className = 'crop-card';
        cropCard.innerHTML = `
            <div class="crop-header">
                <div class="crop-name">${crop.name}</div>
                <div class="sustainability-score">Sustainability: ${crop.sustainability}%</div>
            </div>
            <div class="crop-details">
                <div class="crop-detail">
                    <div class="crop-detail-label">Expected Yield</div>
                    <div class="crop-detail-value">${crop.yield}</div>
                </div>
                <div class="crop-detail">
                    <div class="crop-detail-label">Profit Margin</div>
                    <div class="crop-detail-value">${crop.profit}</div>
                </div>
            </div>
            <div class="crop-description">${crop.description}</div>
        `;
        container.appendChild(cropCard);
    });
    
    document.getElementById('cropResults').classList.remove('hidden');
}

// Disease Detection Functions
function handleDragOver(event) {
    event.preventDefault();
    event.currentTarget.classList.add('dragover');
}

function handleDrop(event) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        handleImageFile(files[0]);
    }
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        handleImageFile(file);
    }
}

async function handleImageFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
    }
    
    showLoading();
    
    // Display uploaded image
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('uploadedImage').src = e.target.result;
    };
    reader.readAsDataURL(file);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate mock disease analysis
    const analysis = generateMockDiseaseAnalysis();
    displayDiseaseAnalysis(analysis);
    
    hideLoading();
}

function generateMockDiseaseAnalysis() {
    const diseases = [
        {
            name: 'Leaf Blight',
            confidence: 87,
            description: 'Fungal disease affecting leaf tissues, commonly seen in humid conditions.',
            treatments: [
                'Apply copper-based fungicide',
                'Improve air circulation',
                'Remove affected leaves',
                'Reduce irrigation frequency'
            ]
        },
        {
            name: 'Powdery Mildew',
            confidence: 92,
            description: 'White powdery fungal growth on leaves and stems.',
            treatments: [
                'Apply sulfur-based fungicide',
                'Increase spacing between plants',
                'Avoid overhead watering',
                'Use resistant varieties'
            ]
        },
        {
            name: 'Bacterial Spot',
            confidence: 78,
            description: 'Bacterial infection causing dark spots on leaves and fruits.',
            treatments: [
                'Apply copper bactericide',
                'Remove infected plant material',
                'Improve drainage',
                'Use drip irrigation'
            ]
        }
    ];
    
    return diseases[Math.floor(Math.random() * diseases.length)];
}

function displayDiseaseAnalysis(analysis) {
    document.getElementById('diseaseName').textContent = analysis.name;
    document.getElementById('confidenceScore').textContent = `Confidence: ${analysis.confidence}%`;
    document.getElementById('diseaseDescription').textContent = analysis.description;
    
    displayRecommendations('treatmentList', analysis.treatments);
    
    document.getElementById('diseaseResults').classList.remove('hidden');
}

// Chat Functions
function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Show typing indicator
    const typingId = addChatMessage('Typing...', 'bot');
    
    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Remove typing indicator and add response
    document.getElementById(typingId).remove();
    const response = generateChatResponse(message);
    addChatMessage(response, 'bot');
}

function addChatMessage(message, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    const messageId = 'msg_' + Date.now();
    messageDiv.id = messageId;
    messageDiv.className = `message ${sender}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = message;
    
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    return messageId;
}

function generateChatResponse(userMessage) {
    const responses = [
        "Based on your question about farming, I recommend consulting with local agricultural experts for the best results.",
        "That's a great question! For optimal crop growth, consider factors like soil pH, moisture levels, and seasonal timing.",
        "I suggest implementing sustainable farming practices that can improve both yield and environmental impact.",
        "Weather conditions play a crucial role in farming decisions. Always monitor forecasts before major field operations.",
        "Crop rotation is an excellent practice that can improve soil health and reduce pest problems naturally.",
        "For pest management, integrated approaches combining biological and chemical controls often work best.",
        "Soil testing is fundamental to successful farming. I recommend testing at least once per season.",
        "Water management is critical - both too much and too little can significantly impact crop yields."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Market Price Functions
async function getMarketPrices() {
    const location = document.getElementById('marketLocationInput').value.trim();
    
    if (!location) {
        alert('Please enter a market location');
        return;
    }
    
    showLoading();
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate mock market data
    const marketData = generateMockMarketData();
    displayMarketPrices(marketData);
    
    hideLoading();
}

function generateMockMarketData() {
    const crops = [
        { name: 'Wheat', icon: '🌾', price: 250, change: 5.2 },
        { name: 'Rice', icon: '🍚', price: 180, change: -2.1 },
        { name: 'Corn', icon: '🌽', price: 220, change: 8.7 },
        { name: 'Soybeans', icon: '🫘', price: 420, change: 3.4 },
        { name: 'Cotton', icon: '🌱', price: 850, change: -1.8 },
        { name: 'Sugarcane', icon: '🎋', price: 45, change: 2.9 }
    ];
    
    return {
        prices: crops.map(crop => ({
            ...crop,
            price: crop.price + Math.floor(Math.random() * 40 - 20), // ±20 variation
            change: crop.change + (Math.random() * 4 - 2) // ±2 variation
        })),
        insights: [
            'Wheat prices are trending upward due to increased export demand',
            'Rice market remains stable with adequate supply',
            'Corn shows strong growth potential for next quarter',
            'Weather conditions may impact upcoming harvest prices'
        ]
    };
}

function displayMarketPrices(data) {
    const priceList = document.getElementById('priceList');
    priceList.innerHTML = '';
    
    data.prices.forEach(item => {
        const priceItem = document.createElement('div');
        priceItem.className = 'price-item';
        
        const changeClass = item.change >= 0 ? 'positive' : 'negative';
        const changeSymbol = item.change >= 0 ? '+' : '';
        
        priceItem.innerHTML = `
            <div class="price-crop">
                <div class="crop-icon">${item.icon}</div>
                <div class="crop-name-price">${item.name}</div>
            </div>
            <div class="price-info">
                <div class="current-price">$${item.price}/ton</div>
                <div class="price-change ${changeClass}">${changeSymbol}${item.change.toFixed(1)}%</div>
            </div>
        `;
        
        priceList.appendChild(priceItem);
    });
    
    displayRecommendations('marketInsightsList', data.insights);
    
    document.getElementById('marketResults').classList.remove('hidden');
}

// Voice Recognition Functions
let recognition = null;

function startVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert('Voice recognition not supported in this browser');
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = currentLanguage === 'hi' ? 'hi-IN' : currentLanguage === 'es' ? 'es-ES' : 'en-US';
    
    const voiceButton = document.getElementById('voiceButton');
    const voiceButtonText = document.getElementById('voiceButtonText');
    
    voiceButton.classList.add('listening');
    voiceButtonText.textContent = 'Listening...';
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        processVoiceCommand(transcript);
    };
    
    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
        resetVoiceButton();
    };
    
    recognition.onend = function() {
        resetVoiceButton();
    };
    
    recognition.start();
}

function resetVoiceButton() {
    const voiceButton = document.getElementById('voiceButton');
    const voiceButtonText = document.getElementById('voiceButtonText');
    
    voiceButton.classList.remove('listening');
    voiceButtonText.textContent = translations[currentLanguage].voiceButtonText || 'Voice Assistant';
}

function processVoiceCommand(command) {
    const lowerCommand = command.toLowerCase();
    
    if (lowerCommand.includes('soil') || lowerCommand.includes('मिट्टी') || lowerCommand.includes('suelo')) {
        showScreen('soilScreen');
    } else if (lowerCommand.includes('weather') || lowerCommand.includes('मौसम') || lowerCommand.includes('tiempo')) {
        showScreen('weatherScreen');
    } else if (lowerCommand.includes('crop') || lowerCommand.includes('फसल') || lowerCommand.includes('cultivo')) {
        showScreen('cropScreen');
    } else if (lowerCommand.includes('disease') || lowerCommand.includes('रोग') || lowerCommand.includes('enfermedad')) {
        showScreen('diseaseScreen');
    } else if (lowerCommand.includes('chat') || lowerCommand.includes('चैट') || lowerCommand.includes('chat')) {
        showScreen('chatScreen');
    } else if (lowerCommand.includes('market') || lowerCommand.includes('बाजार') || lowerCommand.includes('mercado')) {
        showScreen('marketScreen');
    } else if (lowerCommand.includes('home') || lowerCommand.includes('होम') || lowerCommand.includes('inicio')) {
        showScreen('homeScreen');
    } else {
        // If in chat screen, send the voice command as a chat message
        if (currentScreen === 'chatScreen') {
            document.getElementById('chatInput').value = command;
            sendChatMessage();
        } else {
            alert(`Voice command received: "${command}". Try saying commands like "show soil analysis" or "open weather forecast".`);
        }
    }
}

// Utility Functions
function displayRecommendations(containerId, recommendations) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        container.appendChild(li);
    });
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('agriAI_language');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
        document.getElementById('languageSelect').value = savedLanguage;
    }
    
    // Apply initial language
    updateLanguage();
    
    // Initialize navigation
    updateBackButton();
    
    // Set up drag and drop for upload area
    const uploadArea = document.getElementById('uploadArea');
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('drop', handleDrop);
    uploadArea.addEventListener('dragleave', function(event) {
        event.currentTarget.classList.remove('dragover');
    });
    
    console.log('AgriAI Application Initialized Successfully');
});