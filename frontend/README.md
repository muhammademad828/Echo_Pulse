# 🎨 EcoPulse Frontend

Vanilla JavaScript frontend for the EcoPulse air quality monitoring platform.

## 📁 File Structure

```
frontend/
├── index.html          # Landing page
├── login.html          # Login page
├── register.html       # Registration page
├── dashboard.html      # User dashboard
├── map.html            # Interactive map page
├── chatbot.html        # Chatbot interface
├── demo.html           # Public demo page
├── style.css           # Main stylesheet
├── script.js           # Core utilities and API functions
├── dashboard.js        # Dashboard functionality
├── map.js              # Map functionality
├── chatbot.js          # Chatbot functionality
└── demo.js             # Demo page functionality
```

## 🚀 Running the Frontend

### Option 1: PHP Built-in Server (Recommended)
```bash
php -S localhost:3000
```

### Option 2: Python HTTP Server
```bash
python -m http.server 3000
```

### Option 3: Node.js http-server
```bash
npx http-server -p 3000
```

### Option 4: Direct File Access
Simply open `index.html` in your browser (some features may not work).

## 🔧 Configuration

### API Endpoint

Edit `script.js` to change the API base URL:

```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

For production, change to your production API URL:

```javascript
const API_BASE_URL = 'https://your-domain.com/api';
```

## 📄 Pages Overview

### 1. index.html - Landing Page
- Hero section with live AQI widget
- Features showcase
- Interactive demo map
- Call-to-action buttons

### 2. demo.html - Public Demo
- Try without registration
- City search functionality
- Real-time air quality data
- Health recommendations

### 3. register.html - Registration
- User registration form
- Client-side validation
- Auto-login after registration

### 4. login.html - Login
- Simple login form
- Token-based authentication
- Error handling

### 5. dashboard.html - User Dashboard
- Current location AQI
- 7-day forecast
- Pollutant levels
- Health recommendations
- Favorite cities management
- Mini map preview

### 6. map.html - Interactive Map
- Global air quality visualization
- Multiple city markers
- Color-coded AQI indicators
- Search functionality
- Detailed location information

### 7. chatbot.html - Echo Bot
- AI-powered chatbot
- Environmental Q&A
- Chat history
- Quick question buttons

## 🎨 Styling

### CSS Architecture

The `style.css` file is organized into sections:

1. **Global Styles**: Reset, variables, typography
2. **Navigation**: Navbar and menu
3. **Buttons**: All button styles
4. **Hero Section**: Landing page hero
5. **Sections**: General section styles
6. **Features**: Feature cards and grids
7. **Footer**: Footer layout
8. **Auth Pages**: Login/register forms
9. **Dashboard**: Dashboard layout
10. **Maps**: Map containers
11. **Chatbot**: Chat interface
12. **Modals**: Modal dialogs
13. **Responsive**: Media queries

### CSS Variables

```css
:root {
    --primary-color: #f4e04d;
    --dark-bg: #1a1d29;
    --card-bg: #252837;
    --text-primary: #ffffff;
    --text-secondary: #b8bcc8;
    /* AQI Colors */
    --aqi-good: #00e400;
    --aqi-moderate: #ffff00;
    --aqi-unhealthy: #ff0000;
    /* ... more colors */
}
```

## 🔌 JavaScript Modules

### script.js - Core Functions

**Configuration:**
- `API_BASE_URL`: API endpoint

**Authentication:**
- `getToken()`: Get auth token
- `getUser()`: Get user data
- `isAuthenticated()`: Check auth status
- `logout()`: Logout user

**Air Quality:**
- `fetchAirQuality(lat, lon)`: Fetch AQI data
- `updateAirQualityDisplay()`: Update UI
- `getAQIColor(aqi)`: Get color for AQI
- `getAQIQuality(aqi)`: Get quality text
- `getHealthRecommendations(aqi)`: Get recommendations

**Utilities:**
- `formatDate()`: Format timestamps
- `searchCityByName()`: Geocoding
- `generateForecast()`: Mock forecast data

### dashboard.js - Dashboard Logic

**Functions:**
- `loadCurrentLocation()`: Get user location
- `loadAirQualityData()`: Fetch AQI data
- `displayAirQualityData()`: Update dashboard
- `updateHealthRecommendations()`: Update health tips
- `updatePollutants()`: Update pollutant display
- `updateForecast()`: Update forecast
- `loadFavoriteCities()`: Load favorites
- `addFavoriteCity()`: Add to favorites
- `removeFavorite()`: Remove from favorites

### map.js - Map Functionality

**Functions:**
- `initMainMap()`: Initialize Leaflet map
- `loadCitiesAirQuality()`: Load multiple cities
- `addCityMarker()`: Add marker to map
- `showLocationDetails()`: Show sidebar details
- `searchLocation()`: Search and zoom to location

### chatbot.js - Chat Logic

**Functions:**
- `sendMessage()`: Send chat message
- `addMessageToChat()`: Add message to UI
- `loadChatHistory()`: Load past messages
- `sendQuickMessage()`: Send predefined question

### demo.js - Demo Page

**Functions:**
- `initDemoMap()`: Initialize demo map
- `loadDemoData()`: Load demo air quality data
- `displayDemoData()`: Update demo UI
- `demoSearchCity()`: Search functionality
- `useMyLocation()`: Use geolocation

## 🗺️ Map Integration

### Leaflet.js

The project uses Leaflet for interactive maps:

```html
<!-- CSS -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />

<!-- JS -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

### Map Initialization

```javascript
const map = L.map('mapElement').setView([lat, lon], zoom);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);
```

### Adding Markers

```javascript
L.circleMarker([lat, lon], {
    radius: 15,
    fillColor: getAQIColor(aqi),
    color: '#fff',
    weight: 2,
    opacity: 1,
    fillOpacity: 0.8
}).addTo(map).bindPopup('Popup content');
```

## 🔐 Authentication Flow

### Registration
1. User fills form
2. Frontend validates input
3. POST to `/api/register`
4. Save token to localStorage
5. Redirect to dashboard

### Login
1. User enters credentials
2. POST to `/api/login`
3. Save token to localStorage
4. Redirect to dashboard

### Protected Pages
1. Check for token in localStorage
2. If no token, redirect to login
3. Include token in API requests

### Logout
1. POST to `/api/logout` with token
2. Clear localStorage
3. Redirect to home

## 📊 Data Flow

### Fetching Air Quality Data

```javascript
// 1. Get coordinates (geolocation or search)
const lat = 30.0444;
const lon = 31.2357;

// 2. Fetch from API
const response = await fetch(
    `${API_BASE_URL}/air-quality?lat=${lat}&lon=${lon}`,
    {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}` // if authenticated
        }
    }
);

// 3. Parse response
const result = await response.json();

// 4. Update UI
if (result.success) {
    displayAirQualityData(result.data);
}
```

## 🎨 UI Components

### AQI Gauge

SVG-based semicircular gauge:

```html
<svg viewBox="0 0 200 120" class="gauge-svg">
    <path d="M 20 100 A 80 80 0 0 1 180 100" 
          fill="none" 
          stroke="#e0e0e0" 
          stroke-width="20"/>
    <path id="gaugeProgress" 
          d="M 20 100 A 80 80 0 0 1 180 100" 
          fill="none" 
          stroke="#4caf50" 
          stroke-width="20"/>
    <text x="100" y="80" class="gauge-value">42</text>
    <text x="100" y="100" class="gauge-label">AQI</text>
</svg>
```

### Loading States

```javascript
// Show loading
btnText.style.display = 'none';
btnLoader.style.display = 'inline-block';

// Hide loading
btnText.style.display = 'inline';
btnLoader.style.display = 'none';
```

## 🐛 Error Handling

### API Errors

```javascript
try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (response.ok && data.success) {
        // Success
    } else {
        // Show error message
        showError(data.message);
    }
} catch (error) {
    // Network error
    showError('Network error. Please try again.');
}
```

### Validation Errors

```javascript
if (!email || !password) {
    showError('Please fill all fields');
    return;
}

if (password.length < 8) {
    showError('Password must be at least 8 characters');
    return;
}
```

## 📱 Responsive Design

### Mobile Breakpoint

```css
@media (max-width: 768px) {
    .hero .container {
        grid-template-columns: 1fr;
    }
    
    .nav-menu {
        display: none;
    }
    
    .dashboard-grid {
        grid-template-columns: 1fr;
    }
}
```

## 🚀 Performance Tips

1. **Minimize API Calls**: Cache data when possible
2. **Debounce Search**: Wait for user to stop typing
3. **Lazy Load**: Load data as needed
4. **Optimize Images**: Use appropriate formats and sizes
5. **Minify in Production**: Minify CSS and JS

## 🔧 Customization

### Changing Colors

Edit CSS variables in `style.css`:

```css
:root {
    --primary-color: #your-color;
    --dark-bg: #your-bg;
}
```

### Adding New Pages

1. Create HTML file
2. Include CSS and JS files
3. Add navigation link
4. Create corresponding JS file if needed

### Modifying API Calls

Edit functions in `script.js` or page-specific JS files.

## 📚 Dependencies

### External Libraries

- **Leaflet.js 1.9.4**: Interactive maps
- **OpenStreetMap**: Map tiles

### APIs Used

- **Backend API**: Laravel API (localhost:8000)
- **Nominatim**: Geocoding (OpenStreetMap)

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Notes

- No build process required
- Pure vanilla JavaScript
- No npm dependencies
- Works offline (except API calls)
- Progressive enhancement approach

---

**Built with ❤️ using Vanilla JavaScript**
