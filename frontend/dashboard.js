// Dashboard specific JavaScript

let currentLocation = { lat: 30.0444, lon: 31.2357, city: 'Cairo' };
let miniMapInstance = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    loadCurrentLocation();
    loadFavoriteCities();
    initMiniMap();
});

// Load current location air quality
async function loadCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async position => {
                currentLocation.lat = position.coords.latitude;
                currentLocation.lon = position.coords.longitude;
                await loadAirQualityData();
            },
            async error => {
                console.log('Geolocation error, using default location');
                await loadAirQualityData();
            }
        );
    } else {
        await loadAirQualityData();
    }
}

// Load air quality data for current location
async function loadAirQualityData() {
    try {
        const token = getToken();
        const headers = {
            'Accept': 'application/json'
        };
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        const response = await fetch(
            `${API_BASE_URL}/air-quality?lat=${currentLocation.lat}&lon=${currentLocation.lon}&city=${currentLocation.city}`,
            { headers }
        );
        
        const result = await response.json();
        
        if (result.success && result.data) {
            displayAirQualityData(result.data);
        }
    } catch (error) {
        console.error('Error loading air quality:', error);
        // Use mock data if API fails
        displayAirQualityData(getMockData());
    }
}

// Get mock data for testing
function getMockData() {
    return {
        aqi: 85,
        quality: 'Moderate',
        location: currentLocation.city,
        pm25: 35,
        pm10: 55,
        co: 0.5,
        no2: 25,
        o3: 45,
        so2: 8,
        last_updated: new Date().toISOString()
    };
}

// Display air quality data
function displayAirQualityData(data) {
    // Update city name
    document.getElementById('currentCity').textContent = data.location || currentLocation.city;
    
    // Update AQI gauge
    updateGauge(data.aqi, '');
    
    // Update status
    const statusElement = document.getElementById('aqiQuality');
    const statusIcon = document.querySelector('.status-icon');
    if (statusElement) {
        statusElement.textContent = data.quality || getAQIQuality(data.aqi);
    }
    if (statusIcon) {
        statusIcon.textContent = getAQIIcon(data.aqi);
    }
    
    // Update last update time
    const lastUpdate = document.getElementById('lastUpdate');
    if (lastUpdate) {
        lastUpdate.textContent = formatDate(data.last_updated || new Date());
    }
    
    // Update health recommendations
    updateHealthRecommendations(data.aqi);
    
    // Update pollutants
    updatePollutants(data);
    
    // Update forecast
    updateForecast(data.aqi);
    
    // Update mini map
    if (miniMapInstance) {
        updateMiniMapMarker(data.aqi);
    }
}

// Update health recommendations
function updateHealthRecommendations(aqi) {
    const container = document.getElementById('healthRecommendations');
    if (!container) return;
    
    const recommendations = getHealthRecommendations(aqi);
    
    container.innerHTML = recommendations.map(rec => `
        <div class="recommendation-item">
            <span class="rec-icon">${rec.icon}</span>
            <span>${rec.text}</span>
        </div>
    `).join('');
}

// Update pollutants display
function updatePollutants(data) {
    const container = document.getElementById('pollutantsList');
    if (!container) return;
    
    const pollutants = [
        { name: 'CO', value: data.co, unit: 'μg/m³', label: 'Carbon Monoxide' },
        { name: 'NO₂', value: data.no2, unit: 'μg/m³', label: 'Nitrogen Dioxide' },
        { name: 'O₃', value: data.o3, unit: 'μg/m³', label: 'Ozone' },
        { name: 'SO₂', value: data.so2, unit: 'μg/m³', label: 'Sulfur Dioxide' },
        { name: 'PM2.5', value: data.pm25, unit: 'μg/m³', label: 'Fine Particles' },
        { name: 'PM10', value: data.pm10, unit: 'μg/m³', label: 'Coarse Particles' }
    ];
    
    container.innerHTML = pollutants.map(p => `
        <div class="pollutant-item">
            <div>
                <span class="pollutant-name">${p.name}</span>
                <small style="color: var(--text-secondary); display: block;">${p.label}</small>
            </div>
            <span class="pollutant-value">${p.value ? p.value.toFixed(2) : '--'} ${p.unit}</span>
        </div>
    `).join('');
}

// Update forecast
function updateForecast(baseAqi) {
    const container = document.getElementById('forecastContainer');
    if (!container) return;
    
    const forecast = generateForecast(baseAqi);
    
    container.innerHTML = forecast.map(day => `
        <div class="forecast-day">
            <div class="forecast-day-name">${day.day}</div>
            <div class="forecast-icon">${day.icon}</div>
            <div class="forecast-aqi" style="color: ${getAQIColor(day.aqi)}">${day.aqi}</div>
        </div>
    `).join('');
}

// Initialize mini map
function initMiniMap() {
    const mapElement = document.getElementById('miniMap');
    if (!mapElement) return;
    
    miniMapInstance = L.map('miniMap').setView([currentLocation.lat, currentLocation.lon], 10);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(miniMapInstance);
    
    // Add marker
    L.circleMarker([currentLocation.lat, currentLocation.lon], {
        radius: 15,
        fillColor: '#ffff00',
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
    }).addTo(miniMapInstance);
}

// Update mini map marker
function updateMiniMapMarker(aqi) {
    if (!miniMapInstance) return;
    
    miniMapInstance.eachLayer(layer => {
        if (layer instanceof L.CircleMarker) {
            layer.setStyle({
                fillColor: getAQIColor(aqi)
            });
        }
    });
}

// Search city
async function searchCity() {
    const input = document.getElementById('citySearch');
    if (!input || !input.value.trim()) return;
    
    const cityName = input.value.trim();
    const location = await searchCityByName(cityName);
    
    if (location) {
        currentLocation = {
            lat: location.lat,
            lon: location.lon,
            city: cityName
        };
        
        await loadAirQualityData();
        
        // Update mini map
        if (miniMapInstance) {
            miniMapInstance.setView([location.lat, location.lon], 10);
            miniMapInstance.eachLayer(layer => {
                if (layer instanceof L.CircleMarker) {
                    miniMapInstance.removeLayer(layer);
                }
            });
            
            L.circleMarker([location.lat, location.lon], {
                radius: 15,
                fillColor: '#ffff00',
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(miniMapInstance);
        }
    } else {
        alert('City not found. Please try another name.');
    }
}

// Load favorite cities
async function loadFavoriteCities() {
    const container = document.getElementById('favoriteCities');
    if (!container) return;
    
    const token = getToken();
    if (!token) {
        container.innerHTML = '<div class="loading-text">Please login to see favorites</div>';
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/favorites`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });
        
        const result = await response.json();
        
        if (result.success && result.data) {
            if (result.data.length === 0) {
                container.innerHTML = '<div class="loading-text">No favorite cities yet</div>';
                return;
            }
            
            // Fetch air quality for each favorite
            const favoritesWithAqi = await Promise.all(
                result.data.map(async fav => {
                    const aqiResponse = await fetch(
                        `${API_BASE_URL}/air-quality?lat=${fav.latitude}&lon=${fav.longitude}`,
                        {
                            headers: { 'Accept': 'application/json' }
                        }
                    );
                    const aqiData = await aqiResponse.json();
                    return {
                        ...fav,
                        aqi: aqiData.success ? aqiData.data.aqi : null
                    };
                })
            );
            
            displayFavorites(favoritesWithAqi);
        }
    } catch (error) {
        console.error('Error loading favorites:', error);
        container.innerHTML = '<div class="loading-text">Error loading favorites</div>';
    }
}

// Display favorites
function displayFavorites(favorites) {
    const container = document.getElementById('favoriteCities');
    if (!container) return;
    
    container.innerHTML = favorites.map(fav => `
        <div class="favorite-item">
            <button class="favorite-remove" onclick="removeFavorite(${fav.id})" title="Remove">×</button>
            <h4>${fav.city_name}</h4>
            <div class="favorite-aqi" style="color: ${getAQIColor(fav.aqi || 0)}">
                ${fav.aqi || '--'}
            </div>
            <small style="color: var(--text-secondary);">AQI</small>
        </div>
    `).join('');
}

// Show add favorite modal
function showAddFavoriteModal() {
    const modal = document.getElementById('addFavoriteModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

// Close add favorite modal
function closeAddFavoriteModal() {
    const modal = document.getElementById('addFavoriteModal');
    if (modal) {
        modal.style.display = 'none';
        document.getElementById('favCityName').value = '';
        document.getElementById('favCountry').value = '';
        document.getElementById('modalError').style.display = 'none';
    }
}

// Add favorite city
async function addFavoriteCity() {
    const cityName = document.getElementById('favCityName').value.trim();
    const country = document.getElementById('favCountry').value.trim();
    const errorElement = document.getElementById('modalError');
    
    if (!cityName) {
        errorElement.textContent = 'Please enter a city name';
        errorElement.style.display = 'block';
        return;
    }
    
    // Get coordinates for the city
    const location = await searchCityByName(cityName);
    
    if (!location) {
        errorElement.textContent = 'City not found. Please try another name.';
        errorElement.style.display = 'block';
        return;
    }
    
    const token = getToken();
    
    try {
        const response = await fetch(`${API_BASE_URL}/favorites`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                city_name: cityName,
                country: country,
                latitude: location.lat,
                longitude: location.lon
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            closeAddFavoriteModal();
            loadFavoriteCities();
        } else {
            errorElement.textContent = result.message || 'Failed to add city';
            errorElement.style.display = 'block';
        }
    } catch (error) {
        console.error('Error adding favorite:', error);
        errorElement.textContent = 'Network error. Please try again.';
        errorElement.style.display = 'block';
    }
}

// Remove favorite city
async function removeFavorite(id) {
    if (!confirm('Remove this city from favorites?')) return;
    
    const token = getToken();
    
    try {
        const response = await fetch(`${API_BASE_URL}/favorites/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });
        
        const result = await response.json();
        
        if (result.success) {
            loadFavoriteCities();
        }
    } catch (error) {
        console.error('Error removing favorite:', error);
    }
}
