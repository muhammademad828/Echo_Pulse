// Demo page specific JavaScript

let demoLocation = { lat: 30.0444, lon: 31.2357, city: 'Cairo, Egypt' };
let demoMapInstance = null;

// Initialize demo page
document.addEventListener('DOMContentLoaded', function() {
    initDemoMap();
    loadDemoData();
});

// Initialize demo map
function initDemoMap() {
    const mapElement = document.getElementById('demoMap');
    if (!mapElement) return;
    
    demoMapInstance = L.map('demoMap').setView([demoLocation.lat, demoLocation.lon], 10);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(demoMapInstance);
    
    // Add marker
    L.circleMarker([demoLocation.lat, demoLocation.lon], {
        radius: 15,
        fillColor: '#ffff00',
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
    }).addTo(demoMapInstance).bindPopup(`
        <strong>${demoLocation.city}</strong><br>
        Current location
    `);
}

// Load demo data
async function loadDemoData() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/air-quality?lat=${demoLocation.lat}&lon=${demoLocation.lon}`,
            {
                headers: { 'Accept': 'application/json' }
            }
        );
        
        const result = await response.json();
        
        if (result.success && result.data) {
            displayDemoData(result.data);
        }
    } catch (error) {
        console.error('Error loading demo data:', error);
    }
}

// Display demo data
function displayDemoData(data) {
    // Update city name
    document.getElementById('demoCity').textContent = demoLocation.city;
    
    // Update AQI gauge
    updateDemoGauge(data.aqi);
    
    // Update status
    const qualityElement = document.getElementById('demoAqiQuality');
    const iconElement = document.getElementById('demoStatusIcon');
    
    if (qualityElement) {
        qualityElement.textContent = data.quality || getAQIQuality(data.aqi);
    }
    
    if (iconElement) {
        iconElement.textContent = getAQIIcon(data.aqi);
    }
    
    // Update last update
    const lastUpdate = document.getElementById('demoLastUpdate');
    if (lastUpdate) {
        lastUpdate.textContent = formatDate(data.last_updated || new Date());
    }
    
    // Update pollutants
    updateDemoPollutants(data);
    
    // Update recommendations
    updateDemoRecommendations(data.aqi);
    
    // Update map marker color
    if (demoMapInstance) {
        demoMapInstance.eachLayer(layer => {
            if (layer instanceof L.CircleMarker) {
                layer.setStyle({
                    fillColor: getAQIColor(data.aqi)
                });
            }
        });
    }
}

// Update demo gauge
function updateDemoGauge(aqi) {
    const gaugeProgress = document.getElementById('demoGaugeProgress');
    const gaugeValue = document.getElementById('demoGaugeValue');
    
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

// Update demo pollutants
function updateDemoPollutants(data) {
    const container = document.getElementById('demoPollutants');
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

// Update demo recommendations
function updateDemoRecommendations(aqi) {
    const container = document.getElementById('demoRecommendations');
    if (!container) return;
    
    const recommendations = getHealthRecommendations(aqi);
    
    container.innerHTML = recommendations.map(rec => `
        <div class="recommendation-item">
            <span class="rec-icon">${rec.icon}</span>
            <span>${rec.text}</span>
        </div>
    `).join('');
}

// Demo search city
async function demoSearchCity() {
    const input = document.getElementById('demoSearch');
    if (!input || !input.value.trim()) return;
    
    const cityName = input.value.trim();
    const location = await searchCityByName(cityName);
    
    if (location) {
        demoLocation = {
            lat: location.lat,
            lon: location.lon,
            city: cityName
        };
        
        // Update map
        if (demoMapInstance) {
            demoMapInstance.setView([location.lat, location.lon], 10);
            
            // Remove old markers
            demoMapInstance.eachLayer(layer => {
                if (layer instanceof L.CircleMarker) {
                    demoMapInstance.removeLayer(layer);
                }
            });
            
            // Add new marker
            L.circleMarker([location.lat, location.lon], {
                radius: 15,
                fillColor: '#ffff00',
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(demoMapInstance).bindPopup(`
                <strong>${cityName}</strong><br>
                Current location
            `);
        }
        
        // Load new data
        await loadDemoData();
    } else {
        alert('City not found. Please try another name.');
    }
}

// Use my location
function useMyLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async position => {
                demoLocation = {
                    lat: position.coords.latitude,
                    lon: position.coords.longitude,
                    city: 'Your Location'
                };
                
                // Update map
                if (demoMapInstance) {
                    demoMapInstance.setView([demoLocation.lat, demoLocation.lon], 10);
                    
                    // Remove old markers
                    demoMapInstance.eachLayer(layer => {
                        if (layer instanceof L.CircleMarker) {
                            demoMapInstance.removeLayer(layer);
                        }
                    });
                    
                    // Add new marker
                    L.circleMarker([demoLocation.lat, demoLocation.lon], {
                        radius: 15,
                        fillColor: '#ffff00',
                        color: '#fff',
                        weight: 2,
                        opacity: 1,
                        fillOpacity: 0.8
                    }).addTo(demoMapInstance).bindPopup(`
                        <strong>Your Location</strong>
                    `);
                }
                
                // Load data
                await loadDemoData();
            },
            error => {
                alert('Unable to get your location. Please search for a city instead.');
            }
        );
    } else {
        alert('Geolocation is not supported by your browser.');
    }
}

// Handle demo search keypress
function handleDemoSearchKeypress(event) {
    if (event.key === 'Enter') {
        demoSearchCity();
    }
}
