// ===== Configuration =====
const API_BASE_URL = 'http://localhost:8000/api';

// Request notification permission on page load
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// Check location and send notification if pollution is high
async function checkLocationAndNotify() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            try {
                const response = await fetch(`${API_BASE_URL}/air-quality?lat=${lat}&lon=${lon}`);
                const result = await response.json();
                
                if (result.success && result.data) {
                    const aqi = result.data.aqi;
                    const location = result.data.location || 'Your area';
                    
                    // Send notification if AQI is unhealthy (> 150)
                    if (aqi > 150 && 'Notification' in window && Notification.permission === 'granted') {
                        const quality = getAQIQuality(aqi);
                        new Notification('⚠️ Air Quality Alert!', {
                            body: `${location}: ${quality} (AQI: ${aqi})\nStay indoors and avoid outdoor activities.`,
                            icon: 'echopulse.jpg',
                            badge: 'echopulse.jpg',
                            tag: 'air-quality-alert',
                            requireInteraction: true
                        });
                    }
                }
            } catch (error) {
                console.error('Error checking air quality:', error);
            }
        });
    }
}

// Check air quality on page load
window.addEventListener('load', () => {
    checkLocationAndNotify();
    // Check every 30 minutes
    setInterval(checkLocationAndNotify, 30 * 60 * 1000);
});

// ===== Helper Functions =====

// Get authentication token
function getToken() {
    return localStorage.getItem('token');
}

// Get user data
function getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

// Check if user is authenticated (always return true - no login required)
function isAuthenticated() {
    return true; // Always authenticated - no login required
}

// Logout function
function logout() {
    const token = getToken();
    
    if (token) {
        fetch(`${API_BASE_URL}/logout`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        }).catch(err => console.error('Logout error:', err));
    }
    
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

// Fetch air quality data
async function fetchAirQuality(lat, lon, prefix = '') {
    try {
        const response = await fetch(`${API_BASE_URL}/air-quality?lat=${lat}&lon=${lon}`, {
            headers: {
                'Accept': 'application/json'
            }
        });
        
        const result = await response.json();
        
        if (result.success && result.data) {
            updateAirQualityDisplay(result.data, prefix);
            return result.data;
        }
    } catch (error) {
        console.error('Error fetching air quality:', error);
    }
    return null;
}

// Update air quality display
function updateAirQualityDisplay(data, prefix = '') {
    const aqiElement = document.getElementById(`${prefix}${prefix ? '-' : ''}aqi`);
    const qualityElement = document.getElementById(`${prefix}${prefix ? '-' : ''}quality`);
    const locationElement = document.getElementById(`${prefix}${prefix ? '-' : ''}location`);
    
    if (aqiElement) {
        aqiElement.textContent = data.aqi || '--';
    }
    
    if (qualityElement) {
        qualityElement.textContent = data.quality || 'Unknown';
    }
    
    if (locationElement) {
        locationElement.textContent = `📍 ${data.location || 'Unknown Location'}`;
    }
    
    // Update gauge if exists
    updateGauge(data.aqi, prefix);
}

// Update AQI gauge
function updateGauge(aqi, prefix = '') {
    const gaugeProgress = document.getElementById(`${prefix}${prefix ? 'G' : 'g'}augeProgress`);
    const gaugeValue = document.getElementById(`${prefix}${prefix ? 'G' : 'g'}augeValue`);
    
    if (!gaugeProgress || !gaugeValue) return;
    
    const maxAqi = 500;
    const percentage = Math.min((aqi / maxAqi) * 100, 100);
    const circumference = 251.2;
    const offset = circumference - (circumference * percentage / 100);
    
    gaugeProgress.style.strokeDashoffset = offset;
    gaugeProgress.style.stroke = getAQIColor(aqi);
    gaugeValue.textContent = aqi || '--';
    gaugeValue.style.fill = getAQIColor(aqi);
}

// Get AQI color based on value
function getAQIColor(aqi) {
    if (aqi <= 50) return '#00e400';
    if (aqi <= 100) return '#ffff00';
    if (aqi <= 150) return '#ff7e00';
    if (aqi <= 200) return '#ff0000';
    if (aqi <= 300) return '#8f3f97';
    return '#7e0023';
}

// Get AQI quality text
function getAQIQuality(aqi) {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
}

// Get AQI icon
function getAQIIcon(aqi) {
    if (aqi <= 50) return '😊';
    if (aqi <= 100) return '🙂';
    if (aqi <= 150) return '😐';
    if (aqi <= 200) return '😷';
    if (aqi <= 300) return '😨';
    return '☠️';
}

// Get health recommendations based on AQI
function getHealthRecommendations(aqi) {
    if (aqi <= 50) {
        return [
            { icon: '<i class="fas fa-check-circle"></i>', text: 'Air quality is good, no need to worry.' },
            { icon: '<i class="fas fa-running"></i>', text: 'Perfect day for outdoor activities.' },
            { icon: '<i class="fas fa-tree"></i>', text: 'Enjoy your time outside!' }
        ];
    } else if (aqi <= 100) {
        return [
            { icon: '<i class="fas fa-thumbs-up"></i>', text: 'Air quality is acceptable for most people.' },
            { icon: '<i class="fas fa-exclamation-triangle"></i>', text: 'Unusually sensitive people should consider reducing prolonged outdoor exertion.' },
            { icon: '<i class="fas fa-walking"></i>', text: 'Outdoor activities are generally safe.' }
        ];
    } else if (aqi <= 150) {
        return [
            { icon: '<i class="fas fa-exclamation-triangle"></i>', text: 'People with respiratory conditions should limit outdoor activities.' },
            { icon: '<i class="fas fa-child"></i>', text: 'Children and elderly should reduce prolonged outdoor exertion.' },
            { icon: '<i class="fas fa-head-side-mask"></i>', text: 'Consider wearing a mask if you must go outside.' }
        ];
    } else if (aqi <= 200) {
        return [
            { icon: '<i class="fas fa-ban"></i>', text: 'Everyone should avoid prolonged outdoor exertion.' },
            { icon: '<i class="fas fa-home"></i>', text: 'Stay indoors as much as possible.' },
            { icon: '<i class="fas fa-head-side-mask"></i>', text: 'Wear N95 masks when going outside.' },
            { icon: '<i class="fas fa-window-close"></i>', text: 'Keep windows and doors closed.' }
        ];
    } else if (aqi <= 300) {
        return [
            { icon: '<i class="fas fa-exclamation-circle"></i>', text: 'Health alert: everyone may experience serious health effects.' },
            { icon: '<i class="fas fa-home"></i>', text: 'Avoid all outdoor activities.' },
            { icon: '<i class="fas fa-head-side-mask"></i>', text: 'Wear N95 masks even for short trips outside.' },
            { icon: '<i class="fas fa-wind"></i>', text: 'Use air purifiers indoors.' }
        ];
    } else {
        return [
            { icon: '<i class="fas fa-siren-on"></i>', text: 'Health emergency: everyone is at risk.' },
            { icon: '<i class="fas fa-home"></i>', text: 'Stay indoors at all times.' },
            { icon: '<i class="fas fa-head-side-mask"></i>', text: 'Wear N95 masks even indoors if air quality is poor.' },
            { icon: '<i class="fas fa-ambulance"></i>', text: 'Seek medical attention if experiencing symptoms.' }
        ];
    }
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString();
}

// Generate forecast data (mock for now)
function generateForecast(baseAqi) {
    const days = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const forecast = [];
    
    for (let i = 0; i < 7; i++) {
        const variation = Math.floor(Math.random() * 40) - 20;
        const aqi = Math.max(20, Math.min(200, baseAqi + variation));
        
        forecast.push({
            day: days[i],
            aqi: aqi,
            icon: getAQIIcon(aqi)
        });
    }
    
    return forecast;
}

// Search city by name (using geocoding)
async function searchCityByName(cityName) {
    try {
        // Using Nominatim (OpenStreetMap) geocoding API
        const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)}&format=json&limit=1`);
        const data = await response.json();
        
        if (data && data.length > 0) {
            return {
                lat: parseFloat(data[0].lat),
                lon: parseFloat(data[0].lon),
                name: data[0].display_name
            };
        }
    } catch (error) {
        console.error('Geocoding error:', error);
    }
    return null;
}

// Initialize user display
function initUserDisplay() {
    const user = getUser();
    const userNameElements = document.querySelectorAll('#userName');
    
    if (user && userNameElements.length > 0) {
        userNameElements.forEach(el => {
            el.textContent = user.name;
        });
    }
}

// Check authentication on protected pages
function checkAuth() {
    const protectedPages = ['dashboard.html', 'map.html', 'chatbot.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !isAuthenticated()) {
        window.location.href = 'login.html';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initUserDisplay();
});

// Handle search keypress
function handleSearchKeypress(event) {
    if (event.key === 'Enter') {
        searchCity();
    }
}

// Search city function (to be implemented in dashboard.js)
function searchCity() {
    console.log('Search city function called');
}
