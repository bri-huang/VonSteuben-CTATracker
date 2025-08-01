// CTA Dashboard JavaScript
class CTADashboard {
    constructor() {
        this.routes = {
            '82': { name: 'Kimball-Homan', stops: ['11285', '11124'] }, // Kimball & Carmen
            '82-south': { name: 'Kimball-Homan Southbound', stops: ['11285', '11124'] }, // Kimball & Carmen
            '92': { name: 'Foster', stops: ['17496', '4820'] }, // Foster & Kimball
            '92-east': { name: 'Foster Eastbound', stops: ['17496', '4820'] }, // Foster & Kimball
            '93': { name: 'California/Dodge', stops: ['17496', '4820'] }, // Foster & Kimball
            '93-south': { name: 'California/Dodge Southbound', stops: ['17496', '4820'] }, // Foster & Kimball
            'brown': { name: 'Brown Line', stops: ['41290'] } // Kimball Station
        };
        
        this.weatherApiKey = 'ty2RVcchmvUPkHTcVa2RGizpW'; // OpenWeather API key
        this.ctaApiKey = 'ty2RVcchmvUPkHTcVa2RGizpW'; // CTA API key
        
        this.init();
    }

    init() {
        this.loadSavedSettings();
        this.updateDateTime();
        this.loadWeather();
        this.loadArrivals();
        this.setupDailyMessage();
        
        // Listen for messages from admin console
        window.addEventListener('message', (event) => {
            if (event.data.type === 'UPDATE_SETTINGS') {
                this.applyCustomSettings(event.data.settings);
            }
        });
        
        // Update every 30 seconds
        setInterval(() => {
            this.updateDateTime();
            this.loadArrivals();
        }, 30000);
        
        // Update weather every 10 minutes
        setInterval(() => {
            this.loadWeather();
        }, 600000);
    }

    updateDateTime() {
        const now = new Date();
        const timeElement = document.getElementById('current-time');
        const dateElement = document.getElementById('current-date');
        
        timeElement.textContent = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        dateElement.textContent = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    async loadWeather() {
        const weatherInfo = document.getElementById('weather-info');
        
        // Show loading state
        weatherInfo.innerHTML = '<div class="loading">Loading weather...</div>';
        
        try {
            // Use real OpenWeather API
            const weatherData = await this.getRealWeatherData();
            this.displayWeather(weatherData);
        } catch (error) {
            console.error('Error loading weather:', error);
            
            // Show error message briefly, then use mock data
            weatherInfo.innerHTML = '<div class="loading">Weather API unavailable, using demo data...</div>';
            
            setTimeout(async () => {
                try {
                    const weatherData = await this.getMockWeatherData();
                    this.displayWeather(weatherData);
                } catch (mockError) {
                    console.error('Error loading mock weather:', mockError);
                    weatherInfo.innerHTML = '<div class="loading">Unable to load weather</div>';
                }
            }, 2000);
        }
    }

    async getRealWeatherData() {
        // Chicago coordinates: 41.8781° N, 87.6298° W
        const lat = 41.8781;
        const lon = -87.6298;
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.weatherApiKey}&units=imperial`;
        
        console.log('Attempting to fetch weather data from OpenWeather API');
        console.log(`Weather API URL: ${url}`);
        
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Weather API error: ${response.status} - ${response.statusText}`);
            }
            
            const data = await response.json();
            console.log('Weather API response:', data);
            
            // Check if we got a valid response
            if (data.cod && data.cod !== 200) {
                throw new Error(`Weather API error: ${data.message || 'Unknown error'}`);
            }
            
            // Map OpenWeather conditions to Font Awesome icons
            const iconMap = {
                '01d': 'sun',           // clear sky day
                '01n': 'moon',          // clear sky night
                '02d': 'cloud-sun',     // few clouds day
                '02n': 'cloud-moon',    // few clouds night
                '03d': 'cloud',         // scattered clouds
                '03n': 'cloud',
                '04d': 'cloud',         // broken clouds
                '04n': 'cloud',
                '09d': 'cloud-rain',    // shower rain
                '09n': 'cloud-rain',
                '10d': 'cloud-sun-rain', // rain day
                '10n': 'cloud-moon-rain', // rain night
                '11d': 'bolt',          // thunderstorm
                '11n': 'bolt',
                '13d': 'snowflake',     // snow
                '13n': 'snowflake',
                '50d': 'smog',          // mist
                '50n': 'smog'
            };
            
            const weatherData = {
                temperature: Math.round(data.main.temp),
                condition: data.weather[0].main,
                icon: iconMap[data.weather[0].icon] || 'cloud',
                humidity: data.main.humidity,
                windSpeed: Math.round(data.wind.speed)
            };
            
            console.log('Processed weather data:', weatherData);
            return weatherData;
        } catch (error) {
            console.error('Weather API error:', error);
            throw error;
        }
    }

    async getMockWeatherData() {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const conditions = ['Sunny', 'Cloudy', 'Partly Cloudy', 'Rainy', 'Snowy'];
        const icons = ['sun', 'cloud', 'cloud-sun', 'cloud-rain', 'snowflake'];
        
        return {
            temperature: Math.floor(Math.random() * 40) + 20, // 20-60°F
            condition: conditions[Math.floor(Math.random() * conditions.length)],
            icon: icons[Math.floor(Math.random() * icons.length)],
            humidity: Math.floor(Math.random() * 30) + 50, // 50-80%
            windSpeed: Math.floor(Math.random() * 15) + 5 // 5-20 mph
        };
    }

    displayWeather(data) {
        const weatherInfo = document.getElementById('weather-info');
        
        weatherInfo.innerHTML = `
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
                <i class="fas fa-${data.icon} weather-icon" style="color: #f39c12;"></i>
                <span class="temperature">${data.temperature}°F</span>
            </div>
            <div class="weather-details">
                <div><strong>Condition:</strong> ${data.condition}</div>
                <div><strong>Humidity:</strong> ${data.humidity}%</div>
                <div><strong>Wind:</strong> ${data.windSpeed} mph</div>
            </div>
        `;
    }

    async loadArrivals() {
        for (const [routeId, routeInfo] of Object.entries(this.routes)) {
            await this.loadRouteArrivals(routeId, routeInfo);
        }
    }

    async loadRouteArrivals(routeId, routeInfo) {
        const arrivalsElement = document.getElementById(`arrivals-${routeId}`);
        
        // Show loading state
        arrivalsElement.innerHTML = '<div class="loading">Loading arrivals...</div>';
        
        try {
            // Try to get real CTA data first
            const arrivals = await this.getRealArrivals(routeId, routeInfo);
            this.displayArrivals(arrivalsElement, arrivals);
        } catch (error) {
            console.error(`Error loading arrivals for route ${routeId}:`, error);
            
            // Show error message briefly, then try mock data
            arrivalsElement.innerHTML = '<div class="loading">API unavailable, using demo data...</div>';
            
            setTimeout(async () => {
                try {
                    const arrivals = await this.getMockArrivals(routeInfo.name);
                    this.displayArrivals(arrivalsElement, arrivals);
                } catch (mockError) {
                    console.error(`Error loading mock arrivals for route ${routeId}:`, mockError);
                    arrivalsElement.innerHTML = '<div class="loading">Unable to load arrivals</div>';
                }
            }, 2000);
        }
    }

    async getRealArrivals(routeId, routeInfo) {
        const arrivals = [];
        const now = new Date();
        
        console.log(`Attempting to fetch real arrivals for route ${routeId} (${routeInfo.name})`);
        
        // CTA Bus Tracker API endpoint
        const baseUrl = 'http://www.ctabustracker.com/bustime/api/v2';
        
        for (const stopId of routeInfo.stops) {
            try {
                const url = `${baseUrl}/getpredictions?key=${this.ctaApiKey}&rt=${routeId}&stpid=${stopId}&format=json`;
                console.log(`Fetching from: ${url}`);
                
                // Add CORS headers and timeout
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
                
                const response = await fetch(url, {
                    method: 'GET',
                    mode: 'cors',
                    signal: controller.signal,
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    }
                });
                
                clearTimeout(timeoutId);
                
                if (!response.ok) {
                    throw new Error(`CTA API error: ${response.status} - ${response.statusText}`);
                }
                
                const data = await response.json();
                console.log(`CTA API response for stop ${stopId}:`, data);
                
                if (data.bustime_response && data.bustime_response.prd) {
                    console.log(`Found ${data.bustime_response.prd.length} predictions for stop ${stopId}`);
                    for (const prediction of data.bustime_response.prd) {
                        const arrivalTime = new Date(prediction.prdtm);
                        const minutes = Math.round((arrivalTime - now) / 60000);
                        
                        if (minutes >= 0 && minutes <= 30) { // Only show arrivals within 30 minutes
                            arrivals.push({
                                time: arrivalTime.toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                }),
                                minutes: minutes,
                                status: minutes <= 5 ? 'soon' : minutes <= 10 ? 'medium' : 'late'
                            });
                        }
                    }
                } else {
                    console.log(`No predictions found for stop ${stopId}`);
                }
            } catch (error) {
                console.error(`Error fetching data for stop ${stopId}:`, error);
                // Continue with other stops
            }
        }
        
        console.log(`Total arrivals found for route ${routeId}:`, arrivals.length);
        
        // If no real data was found, throw error to trigger fallback
        if (arrivals.length === 0) {
            throw new Error('No real arrival data available');
        }
        
        // Sort by arrival time and remove duplicates
        const uniqueArrivals = arrivals.filter((arrival, index, self) => 
            index === self.findIndex(a => a.time === arrival.time && a.minutes === arrival.minutes)
        );
        
        uniqueArrivals.sort((a, b) => a.minutes - b.minutes);
        
        // Return up to 5 arrivals
        return uniqueArrivals.slice(0, 5);
    }

    async getMockArrivals(routeName) {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
        
        const arrivals = [];
        const now = new Date();
        
        // Generate 3-5 mock arrivals
        const numArrivals = Math.floor(Math.random() * 3) + 3;
        
        for (let i = 0; i < numArrivals; i++) {
            const minutes = Math.floor(Math.random() * 20) + 1; // 1-20 minutes
            const arrivalTime = new Date(now.getTime() + minutes * 60000);
            
            arrivals.push({
                time: arrivalTime.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                }),
                minutes: minutes,
                status: minutes <= 5 ? 'soon' : minutes <= 10 ? 'medium' : 'late'
            });
        }
        
        // Sort by arrival time
        arrivals.sort((a, b) => a.minutes - b.minutes);
        
        return arrivals;
    }

    displayArrivals(element, arrivals) {
        if (arrivals.length === 0) {
            element.innerHTML = '<div class="loading">No arrivals scheduled</div>';
            return;
        }
        
        element.innerHTML = arrivals.map(arrival => `
            <div class="arrival-time ${arrival.status}">
                <span class="time">${arrival.time}</span>
                <span class="minutes">${arrival.minutes} min</span>
            </div>
        `).join('');
    }

    setupDailyMessage() {
        const messages = [
            "Welcome to Von Steuben Metropolitan Science Center! Today's focus: Exploring the wonders of science and discovery.",
            "Science is not just a subject, it's a way of thinking. Let's discover together!",
            "Every day is a new opportunity to learn something amazing about our world.",
            "The best scientists are curious, persistent, and always asking questions.",
            "Today's experiment: Making the world a better place through knowledge and understanding.",
            "Remember: Every great discovery started with a simple question.",
            "Science is everywhere - from the stars above to the cells within us.",
            "Let's make today count with curiosity and creativity!"
        ];
        
        const dailyMessage = document.getElementById('daily-message');
        const today = new Date().getDate();
        const messageIndex = today % messages.length;
        
        // Check for custom message from admin settings
        const savedSettings = localStorage.getItem('dashboardSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            if (settings.useCustomMessage && settings.customMessage) {
                dailyMessage.innerHTML = `<p>${settings.customMessage}</p>`;
                return;
            }
        }
        
        dailyMessage.innerHTML = `<p>${messages[messageIndex]}</p>`;
    }

    // Apply custom settings from admin console
    applyCustomSettings(settings) {
        if (settings.backgroundColor && settings.secondaryColor) {
            document.body.style.background = `linear-gradient(135deg, ${settings.backgroundColor} 0%, ${settings.secondaryColor} 100%)`;
        }
        
        if (settings.accentColor) {
            const style = document.createElement('style');
            style.textContent = `
                .logo { background: linear-gradient(135deg, ${settings.accentColor}, ${settings.accentColor}dd) !important; }
                #current-time { color: ${settings.accentColor} !important; }
                .weather-section h2 i { color: ${settings.accentColor} !important; }
                .message-section h2 i { color: ${settings.accentColor} !important; }
                .arrivals-section h2 i { color: ${settings.accentColor} !important; }
            `;
            document.head.appendChild(style);
        }
        
        if (settings.useCustomMessage && settings.customMessage) {
            const dailyMessage = document.getElementById('daily-message');
            dailyMessage.innerHTML = `<p>${settings.customMessage}</p>`;
        }
    }

    // Load saved settings on startup
    loadSavedSettings() {
        const savedSettings = localStorage.getItem('dashboardSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            this.applyCustomSettings(settings);
        }
    }

    // Real CTA API integration (commented out for demo)
    /*
    async getCTAArrivals(stopId) {
        const url = `http://www.ctabustracker.com/bustime/api/v2/getpredictions?key=${this.ctaApiKey}&stpid=${stopId}&format=json`;
        
        try {
            const response = await fetch(url);
            const data = await response.json();
            return data.predictions;
        } catch (error) {
            console.error('Error fetching CTA data:', error);
            throw error;
        }
    }

    async getRealWeather() {
        const lat = 41.9756; // Von Steuben coordinates
        const lon = -87.7134;
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.weatherApiKey}&units=imperial`;
        
        try {
            const response = await fetch(url);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching weather data:', error);
            throw error;
        }
    }
    */
}

// Initialize the dashboard when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new CTADashboard();
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add click handlers for route cards
    const routeCards = document.querySelectorAll('.route-card');
    routeCards.forEach(card => {
        card.addEventListener('click', () => {
            // Add a subtle click effect
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        });
    });

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'r' || e.key === 'R') {
            // Refresh data when 'R' is pressed
            location.reload();
        }
    });
}); 