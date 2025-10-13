🔗 Live Demo
You can check a visual preview of the project here:  
[Live Demo](https://friendly-gnome-992d5a.netlify.app/)

Run the Project Locally

⚠️ Note: This is only a simplified demo version of the project.
The full version is more advanced and works in real-time.
For the best experience, it’s recommended to run the project locally on your machine.

# 🌍 EcoPulse - Air Quality Monitoring Platform

**From EarthData to Action: Cloud Computing with Earth Observation Data for Predicting Cleaner, Safer Skies**

EcoPulse is a real-time air quality monitoring platform that uses NASA satellite data and environmental APIs to help people breathe better and live healthier.

## 🚀 Features

### ✨ Core Features

- **Real-time Air Quality Monitoring**: Get live AQI (Air Quality Index) data for any location worldwide
- **Interactive Map**: Visualize air quality across multiple cities with color-coded markers
- **7-Day Forecast**: Plan ahead with air quality predictions
- **Health Recommendations**: Personalized advice based on current air quality levels
- **Favorite Cities**: Track air quality in multiple locations
- **Echo Bot**: AI-powered chatbot to answer environmental questions
- **User Authentication**: Secure login and registration system
- **Pollutant Tracking**: Monitor CO, NO₂, O₃, SO₂, PM2.5, and PM10 levels

### 🛰️ Data Sources

- **OpenAQ API**: Real-time air quality data from monitoring stations worldwide
- **NASA Earth Data**: Satellite observations for environmental monitoring
- **OpenStreetMap**: Geocoding and mapping services
- **OpenAI API** (Optional): Enhanced chatbot responses

## 📁 Project Structure

```
echo-pulse/
├── backend/                 # Laravel API Backend
│   ├── app/
│   │   ├── Http/
│   │   │   └── Controllers/
│   │   │       ├── AuthController.php
│   │   │       ├── AirQualityController.php
│   │   │       ├── FavoriteCityController.php
│   │   │       └── ChatController.php
│   │   └── Models/
│   │       ├── User.php
│   │       ├── FavoriteCity.php
│   │       ├── AirQualityHistory.php
│   │       └── ChatMessage.php
│   ├── database/
│   │   └── migrations/
│   ├── routes/
│   │   └── api.php
│   └── config/
│
└── frontend/               # Vanilla JavaScript Frontend
    ├── index.html         # Landing page
    ├── login.html         # Login page
    ├── register.html      # Registration page
    ├── dashboard.html     # User dashboard
    ├── map.html           # Interactive map
    ├── chatbot.html       # Echo Bot chat interface
    ├── demo.html          # Public demo page
    ├── style.css          # Main stylesheet
    ├── script.js          # Core JavaScript functions
    ├── dashboard.js       # Dashboard functionality
    ├── map.js             # Map functionality
    ├── chatbot.js         # Chatbot functionality
    └── demo.js            # Demo page functionality
```

## 🔧 Installation & Setup

### Prerequisites

- PHP 8.2 or higher
- Composer
- MySQL or SQLite
- Node.js (optional, for development)

### Backend Setup

1. **Navigate to backend directory**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   composer install
   ```

3. **Configure environment**

   - Copy `.env.example` to `.env`

   ```bash
   copy .env.example .env
   ```

   - Update database configuration in `.env`:

   ```env
   DB_CONNECTION=sqlite
   # For SQLite (default)
   DB_DATABASE=database/database.sqlite

   # OR for MySQL
   # DB_CONNECTION=mysql
   # DB_HOST=127.0.0.1
   # DB_PORT=3306
   # DB_DATABASE=echo_pulse
   # DB_USERNAME=root
   # DB_PASSWORD=
   ```

4. **Optional: Add API Keys**

   ```env
   # Optional: For enhanced chatbot responses
   OPENAI_API_KEY=your_openai_api_key_here

   # Optional: NASA API Key (not required for basic functionality)
   NASA_API_KEY=your_nasa_api_key_here
   ```

5. **Generate application key**

   ```bash
   php artisan key:generate
   ```

6. **Run migrations**

   ```bash
   php artisan migrate
   ```

7. **Start the server**

   ```bash
   php artisan serve
   ```

   The API will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**

   ```bash
   cd frontend
   ```

2. **Configure API endpoint**

   - Open `script.js`
   - Verify the API_BASE_URL is correct:

   ```javascript
   const API_BASE_URL = "http://localhost:8000/api";
   ```

3. **Serve the frontend**

   **Option 1: Using PHP built-in server**

   ```bash
   php -S localhost:3000
   ```

   **Option 2: Using Python**

   ```bash
   python -m http.server 3000
   ```

   **Option 3: Using Node.js http-server**

   ```bash
   npx http-server -p 3000
   ```

   **Option 4: Open directly in browser**

   - Simply open `index.html` in your browser
   - Note: Some features may require a local server

4. **Access the application**
   - Open your browser and go to `http://localhost:3000`

## 🎯 Usage Guide

### 1. Landing Page

- View real-time air quality for your location
- Explore features and benefits
- Access the demo without registration

### 2. Demo Page

- Try the platform without creating an account
- Search for any city worldwide
- View air quality data, pollutants, and health recommendations

### 3. Registration & Login

- Create a free account to access all features
- Secure authentication with Laravel Sanctum

### 4. Dashboard

- View detailed air quality information for your location
- See 7-day forecast
- Monitor pollutant levels
- Get personalized health recommendations
- Manage favorite cities

### 5. Interactive Map

- Explore air quality across multiple cities
- Click markers to view detailed information
- Search for specific locations
- Color-coded AQI indicators

### 6. Echo Bot

- Ask questions about air quality
- Learn about pollutants and their effects
- Get health protection tips
- Understand AQI levels

## 🔌 API Endpoints

### Authentication

- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user (requires auth)
- `GET /api/user` - Get authenticated user (requires auth)
- `PUT /api/user/profile` - Update profile (requires auth)

### Air Quality

- `GET /api/air-quality?lat={lat}&lon={lon}` - Get air quality for location
- `POST /api/air-quality/multiple` - Get air quality for multiple locations
- `GET /api/air-quality/history` - Get user's air quality history (requires auth)

### Favorite Cities

- `GET /api/favorites` - Get user's favorite cities (requires auth)
- `POST /api/favorites` - Add city to favorites (requires auth)
- `DELETE /api/favorites/{id}` - Remove city from favorites (requires auth)

### Chatbot

- `POST /api/chat` - Send message to chatbot
- `GET /api/chat/history` - Get chat history (requires auth)

## 🎨 Design Features

### Color Scheme

- **Primary**: Yellow (#f4e04d) - Represents sunlight and awareness
- **Dark Background**: (#1a1d29, #13151f) - Modern, easy on the eyes
- **AQI Colors**: Standard EPA color scale
  - Green (0-50): Good
  - Yellow (51-100): Moderate
  - Orange (101-150): Unhealthy for Sensitive Groups
  - Red (151-200): Unhealthy
  - Purple (201-300): Very Unhealthy
  - Maroon (301+): Hazardous

### Responsive Design

- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly interface

## 🔐 Security Features

- **Laravel Sanctum**: Token-based authentication
- **Password Hashing**: Secure password storage
- **CORS Protection**: Configured for API security
- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Prevention**: Laravel's query builder protection

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📊 Technologies Used

### Backend

- **Laravel 12**: PHP framework
- **Laravel Sanctum**: API authentication
- **SQLite/MySQL**: Database
- **Guzzle**: HTTP client for API requests

### Frontend

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with custom properties
- **Vanilla JavaScript**: No frameworks, pure JS
- **Leaflet.js**: Interactive maps
- **OpenStreetMap**: Map tiles

### APIs

- **OpenAQ API**: Air quality data
- **Nominatim**: Geocoding
- **OpenAI API** (Optional): Enhanced chatbot

## 🐛 Troubleshooting

### Backend Issues

**Problem**: Migration fails

```bash
# Solution: Clear config cache and retry
php artisan config:clear
php artisan migrate:fresh
```

**Problem**: CORS errors

```bash
# Solution: Clear config cache
php artisan config:clear
php artisan serve
```

**Problem**: 500 Internal Server Error

```bash
# Solution: Check logs and permissions
php artisan storage:link
chmod -R 775 storage bootstrap/cache
```

### Frontend Issues

**Problem**: API requests fail

- Check that backend server is running on port 8000
- Verify API_BASE_URL in `script.js`
- Check browser console for CORS errors

**Problem**: Map not loading

- Check internet connection (Leaflet requires CDN)
- Verify Leaflet CDN links in HTML files

**Problem**: Geolocation not working

- Ensure you're using HTTPS or localhost
- Check browser permissions for location access

## 📝 Environment Variables

### Required

```env
APP_NAME=EcoPulse
APP_ENV=local
APP_KEY=base64:...
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite
```

### Optional

```env
# OpenAI API for enhanced chatbot
OPENAI_API_KEY=sk-...

# NASA API (for future enhancements)
NASA_API_KEY=...

# Cache configuration
CACHE_DRIVER=file
SESSION_DRIVER=file
```

## 🚀 Deployment

### Backend Deployment

1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false`
3. Configure production database
4. Run `php artisan config:cache`
5. Run `php artisan route:cache`
6. Deploy to your hosting provider

### Frontend Deployment

1. Update `API_BASE_URL` in `script.js` to production URL
2. Upload all frontend files to web server
3. Ensure CORS is configured on backend for your domain

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, please open an issue in the repository or contact the development team.

## 🙏 Acknowledgments

- NASA for Earth observation data
- OpenAQ for air quality data
- OpenStreetMap contributors
- Laravel community
- Space Apps Challenge

---

**Built with ❤️ for NASA Space Apps Challenge 2025**

**EcoPulse** - Know Your Air Quality, Right Now
