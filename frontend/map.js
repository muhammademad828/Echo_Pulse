// Map page specific JavaScript

let mainMapInstance = null;
let markers = [];

// Major cities with coordinates
const majorCities = [
    { name: 'Cairo', lat: 30.0444, lon: 31.2357, country: 'Egypt' },
    { name: 'Alexandria', lat: 31.2001, lon: 29.9187, country: 'Egypt' },
    { name: 'Giza', lat: 30.0131, lon: 31.2089, country: 'Egypt' },
    { name: 'New York', lat: 40.7128, lon: -74.0060, country: 'USA' },
    { name: 'Los Angeles', lat: 34.0522, lon: -118.2437, country: 'USA' },
    { name: 'London', lat: 51.5074, lon: -0.1278, country: 'UK' },
    { name: 'Paris', lat: 48.8566, lon: 2.3522, country: 'France' },
    { name: 'Tokyo', lat: 35.6762, lon: 139.6503, country: 'Japan' },
    { name: 'Beijing', lat: 39.9042, lon: 116.4074, country: 'China' },
    { name: 'Delhi', lat: 28.7041, lon: 77.1025, country: 'India' },
    { name: 'Mumbai', lat: 19.0760, lon: 72.8777, country: 'India' },
    { name: 'Sydney', lat: -33.8688, lon: 151.2093, country: 'Australia' },
    { name: 'Dubai', lat: 25.2048, lon: 55.2708, country: 'UAE' },
    { name: 'Singapore', lat: 1.3521, lon: 103.8198, country: 'Singapore' },
    { name: 'Berlin', lat: 52.5200, lon: 13.4050, country: 'Germany' },
    { name: 'Madrid', lat: 40.4168, lon: -3.7038, country: 'Spain' },
    { name: 'Rome', lat: 41.9028, lon: 12.4964, country: 'Italy' },
    { name: 'Moscow', lat: 55.7558, lon: 37.6173, country: 'Russia' },
    { name: 'Istanbul', lat: 41.0082, lon: 28.9784, country: 'Turkey' },
    { name: 'Bangkok', lat: 13.7563, lon: 100.5018, country: 'Thailand' }
];

// Initialize map
document.addEventListener('DOMContentLoaded', function() {
    initMainMap();
    loadCitiesAirQuality();
});

// Initialize main map
function initMainMap() {
    const mapElement = document.getElementById('mainMap');
    if (!mapElement) return;
    
    mainMapInstance = L.map('mainMap').setView([30.0, 20.0], 2);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(mainMapInstance);
}

// Load air quality for major cities
async function loadCitiesAirQuality() {
    if (!mainMapInstance) return;
    
    // Prepare locations for batch request
    const locations = majorCities.map(city => ({
        lat: city.lat,
        lon: city.lon,
        city: city.name
    }));
    
    try {
        const response = await fetch(`${API_BASE_URL}/air-quality/multiple`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ locations })
        });
        
        const result = await response.json();
        
        if (result.success && result.data) {
            displayCitiesOnMap(result.data);
        }
    } catch (error) {
        console.error('Error loading cities air quality:', error);
        // Fallback: load cities one by one
        loadCitiesIndividually();
    }
}

// Load cities individually (fallback)
async function loadCitiesIndividually() {
    for (const city of majorCities) {
        try {
            const response = await fetch(
                `${API_BASE_URL}/air-quality?lat=${city.lat}&lon=${city.lon}`,
                {
                    headers: { 'Accept': 'application/json' }
                }
            );
            
            const result = await response.json();
            
            if (result.success && result.data) {
                addCityMarker({
                    city: city.name,
                    lat: city.lat,
                    lon: city.lon,
                    data: result.data
                });
            }
        } catch (error) {
            console.error(`Error loading ${city.name}:`, error);
        }
        
        // Small delay to avoid overwhelming the API
        await new Promise(resolve => setTimeout(resolve, 200));
    }
}

// Display cities on map
function displayCitiesOnMap(citiesData) {
    citiesData.forEach(cityData => {
        addCityMarker(cityData);
    });
}

// Add city marker to map
function addCityMarker(cityData) {
    if (!mainMapInstance) return;
    
    const aqi = cityData.data.aqi || 50;
    const color = getAQIColor(aqi);
    
    const marker = L.circleMarker([cityData.lat, cityData.lon], {
        radius: 12,
        fillColor: color,
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.8
    }).addTo(mainMapInstance);
    
    // Create popup content
    const popupContent = `
        <div style="min-width: 200px;">
            <h3 style="margin: 0 0 10px 0; color: ${color};">${cityData.city}</h3>
            <div style="margin-bottom: 8px;">
                <strong>AQI:</strong> <span style="color: ${color}; font-size: 1.2em;">${aqi}</span>
            </div>
            <div style="margin-bottom: 8px;">
                <strong>Quality:</strong> ${cityData.data.quality || getAQIQuality(aqi)}
            </div>
            <div style="margin-bottom: 8px;">
                <strong>PM2.5:</strong> ${cityData.data.pm25 ? cityData.data.pm25.toFixed(2) : '--'} μg/m³
            </div>
            <div style="margin-bottom: 8px;">
                <strong>PM10:</strong> ${cityData.data.pm10 ? cityData.data.pm10.toFixed(2) : '--'} μg/m³
            </div>
            <div style="font-size: 0.85em; color: #666; margin-top: 8px;">
                Updated: ${formatDate(cityData.data.last_updated || new Date())}
            </div>
        </div>
    `;
    
    marker.bindPopup(popupContent);
    
    // Show details in sidebar on click
    marker.on('click', () => {
        showLocationDetails(cityData);
    });
    
    markers.push(marker);
}

// Show location details in sidebar
function showLocationDetails(cityData) {
    const container = document.getElementById('selectedLocation');
    const detailsContainer = document.getElementById('locationDetails');
    
    if (!container || !detailsContainer) return;
    
    const aqi = cityData.data.aqi || 0;
    const color = getAQIColor(aqi);
    
    detailsContainer.innerHTML = `
        <div style="margin-bottom: 15px;">
            <h4 style="margin: 0 0 5px 0;">${cityData.city}</h4>
            <div style="font-size: 3em; color: ${color}; font-weight: bold; margin: 10px 0;">
                ${aqi}
            </div>
            <div style="font-size: 1.1em; margin-bottom: 10px;">
                ${cityData.data.quality || getAQIQuality(aqi)}
            </div>
        </div>
        
        <div style="margin-bottom: 15px;">
            <strong>Pollutants:</strong>
            <div style="margin-top: 8px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>PM2.5:</span>
                    <span>${cityData.data.pm25 ? cityData.data.pm25.toFixed(2) : '--'} μg/m³</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>PM10:</span>
                    <span>${cityData.data.pm10 ? cityData.data.pm10.toFixed(2) : '--'} μg/m³</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>CO:</span>
                    <span>${cityData.data.co ? cityData.data.co.toFixed(2) : '--'} μg/m³</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>NO₂:</span>
                    <span>${cityData.data.no2 ? cityData.data.no2.toFixed(2) : '--'} μg/m³</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span>O₃:</span>
                    <span>${cityData.data.o3 ? cityData.data.o3.toFixed(2) : '--'} μg/m³</span>
                </div>
                <div style="display: flex; justify-content: space-between;">
                    <span>SO₂:</span>
                    <span>${cityData.data.so2 ? cityData.data.so2.toFixed(2) : '--'} μg/m³</span>
                </div>
            </div>
        </div>
        
        <div style="font-size: 0.9em; color: var(--text-secondary);">
            Last updated: ${formatDate(cityData.data.last_updated || new Date())}
        </div>
    `;
    
    container.style.display = 'block';
}

// Search location on map
async function searchLocation() {
    const input = document.getElementById('mapSearch');
    if (!input || !input.value.trim()) return;
    
    const searchTerm = input.value.trim();
    const location = await searchCityByName(searchTerm);
    
    if (location) {
        // Zoom to location
        mainMapInstance.setView([location.lat, location.lon], 10);
        
        // Fetch and display air quality
        try {
            const response = await fetch(
                `${API_BASE_URL}/air-quality?lat=${location.lat}&lon=${location.lon}`,
                {
                    headers: { 'Accept': 'application/json' }
                }
            );
            
            const result = await response.json();
            
            if (result.success && result.data) {
                // Add temporary marker
                const tempMarker = L.circleMarker([location.lat, location.lon], {
                    radius: 15,
                    fillColor: getAQIColor(result.data.aqi),
                    color: '#fff',
                    weight: 3,
                    opacity: 1,
                    fillOpacity: 0.9
                }).addTo(mainMapInstance);
                
                const cityData = {
                    city: searchTerm,
                    lat: location.lat,
                    lon: location.lon,
                    data: result.data
                };
                
                tempMarker.bindPopup(createPopupContent(cityData)).openPopup();
                showLocationDetails(cityData);
            }
        } catch (error) {
            console.error('Error fetching air quality:', error);
        }
    } else {
        alert('Location not found. Please try another search term.');
    }
}

// Create popup content
function createPopupContent(cityData) {
    const aqi = cityData.data.aqi || 0;
    const color = getAQIColor(aqi);
    
    return `
        <div style="min-width: 200px;">
            <h3 style="margin: 0 0 10px 0; color: ${color};">${cityData.city}</h3>
            <div style="margin-bottom: 8px;">
                <strong>AQI:</strong> <span style="color: ${color}; font-size: 1.2em;">${aqi}</span>
            </div>
            <div style="margin-bottom: 8px;">
                <strong>Quality:</strong> ${cityData.data.quality || getAQIQuality(aqi)}
            </div>
            <div style="margin-bottom: 8px;">
                <strong>PM2.5:</strong> ${cityData.data.pm25 ? cityData.data.pm25.toFixed(2) : '--'} μg/m³
            </div>
            <div style="font-size: 0.85em; color: #666; margin-top: 8px;">
                Updated: ${formatDate(cityData.data.last_updated || new Date())}
            </div>
        </div>
    `;
}

// Handle map search keypress
function handleMapSearchKeypress(event) {
    if (event.key === 'Enter') {
        searchLocation();
    }
}
