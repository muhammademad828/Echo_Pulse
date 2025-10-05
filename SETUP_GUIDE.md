# 🚀 EcoPulse - Quick Setup Guide

This guide will help you get EcoPulse up and running in minutes.

## ⚡ Quick Start (5 Minutes)

### Step 1: Start the Backend (2 minutes)

```bash
# Navigate to backend directory
cd backend

# Run migrations (creates database)
php artisan migrate

# Start Laravel server
php artisan serve
```

✅ Backend is now running at `http://localhost:8000`

### Step 2: Start the Frontend (1 minute)

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Start a simple HTTP server
php -S localhost:3000
```

✅ Frontend is now running at `http://localhost:3000`

### Step 3: Open in Browser

Open your browser and go to: **http://localhost:3000**

🎉 **You're done!** Start exploring EcoPulse!

---

## 📋 Detailed Setup Instructions

### Prerequisites Check

Before starting, make sure you have:

- ✅ PHP 8.2 or higher
  ```bash
  php -v
  ```

- ✅ Composer installed
  ```bash
  composer -V
  ```

If you don't have these, install them first:
- **PHP**: https://www.php.net/downloads
- **Composer**: https://getcomposer.org/download/

### Backend Setup (Detailed)

1. **Install Laravel Dependencies**
   ```bash
   cd backend
   composer install
   ```
   
   This may take 2-3 minutes.

2. **Setup Environment File**
   
   The `.env` file should already exist. If not:
   ```bash
   copy .env.example .env
   php artisan key:generate
   ```

3. **Configure Database**
   
   By default, the project uses SQLite (no configuration needed).
   
   The database file is at: `backend/database/database.sqlite`

4. **Run Database Migrations**
   ```bash
   php artisan migrate
   ```
   
   This creates all necessary tables:
   - users
   - favorite_cities
   - air_quality_history
   - chat_messages

5. **Start the Server**
   ```bash
   php artisan serve
   ```
   
   You should see:
   ```
   INFO  Server running on [http://127.0.0.1:8000]
   ```

### Frontend Setup (Detailed)

1. **Navigate to Frontend**
   ```bash
   cd frontend
   ```

2. **Verify Configuration**
   
   Open `script.js` and check:
   ```javascript
   const API_BASE_URL = 'http://localhost:8000/api';
   ```

3. **Start HTTP Server**
   
   Choose one method:
   
   **Method A: PHP (Recommended)**
   ```bash
   php -S localhost:3000
   ```
   
   **Method B: Python**
   ```bash
   python -m http.server 3000
   ```
   
   **Method C: Node.js**
   ```bash
   npx http-server -p 3000
   ```
   
   **Method D: Direct File**
   - Just open `index.html` in your browser
   - Note: Some features may not work without a server

4. **Access the Application**
   
   Open: http://localhost:3000

---

## 🎯 First Time Usage

### Try the Demo (No Account Required)

1. Go to http://localhost:3000
2. Click **"Demo"** in the navigation
3. Search for any city (e.g., "Cairo", "New York", "London")
4. View real-time air quality data

### Create an Account

1. Click **"Get Started"** or **"Register"**
2. Fill in your details:
   - Name
   - Email
   - Password (minimum 8 characters)
3. Click **"Create Account"**
4. You'll be automatically logged in

### Explore the Dashboard

After logging in, you can:

1. **View Current Air Quality**
   - See AQI for your location
   - View pollutant levels
   - Get health recommendations

2. **Add Favorite Cities**
   - Click "+ Add City"
   - Enter city name
   - Track multiple locations

3. **Explore the Map**
   - Click "Map" in navigation
   - See air quality across multiple cities
   - Click markers for details

4. **Chat with Echo Bot**
   - Click "Echo Bot" in navigation
   - Ask questions about air quality
   - Learn about pollutants

---

## 🔧 Configuration Options

### Using MySQL Instead of SQLite

1. Create a MySQL database:
   ```sql
   CREATE DATABASE echo_pulse;
   ```

2. Update `.env`:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=echo_pulse
   DB_USERNAME=root
   DB_PASSWORD=your_password
   ```

3. Run migrations:
   ```bash
   php artisan migrate:fresh
   ```

### Adding OpenAI API Key (Optional)

For enhanced chatbot responses:

1. Get API key from: https://platform.openai.com/api-keys

2. Add to `.env`:
   ```env
   OPENAI_API_KEY=sk-your-key-here
   ```

3. Restart the server:
   ```bash
   php artisan serve
   ```

### Changing Ports

**Backend Port:**
```bash
php artisan serve --port=8080
```

Then update `frontend/script.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

**Frontend Port:**
```bash
php -S localhost:4000
```

---

## 🧪 Testing the Application

### Test Backend API

1. **Check Health**
   ```bash
   curl http://localhost:8000/up
   ```

2. **Test Air Quality Endpoint**
   ```bash
   curl "http://localhost:8000/api/air-quality?lat=30.0444&lon=31.2357"
   ```

3. **Test Registration**
   ```bash
   curl -X POST http://localhost:8000/api/register \
     -H "Content-Type: application/json" \
     -d '{"name":"Test User","email":"test@example.com","password":"password123","password_confirmation":"password123"}'
   ```

### Test Frontend

1. Open browser console (F12)
2. Check for errors
3. Test features:
   - Search for cities
   - View map
   - Send chat messages

---

## 🐛 Common Issues & Solutions

### Issue: "Class 'Laravel\Sanctum\...' not found"

**Solution:**
```bash
composer require laravel/sanctum
php artisan config:clear
```

### Issue: "SQLSTATE[HY000]: General error: 1 no such table"

**Solution:**
```bash
php artisan migrate:fresh
```

### Issue: "Access to XMLHttpRequest blocked by CORS"

**Solution:**
1. Make sure backend is running on port 8000
2. Clear Laravel config:
   ```bash
   php artisan config:clear
   ```
3. Restart both servers

### Issue: Map not showing

**Solution:**
- Check internet connection (Leaflet loads from CDN)
- Open browser console to see errors
- Verify Leaflet CDN is accessible

### Issue: Geolocation not working

**Solution:**
- Use `http://localhost` (not `http://127.0.0.1`)
- Or use HTTPS
- Check browser location permissions

### Issue: "php artisan serve" not working

**Solution:**
```bash
# Check if port 8000 is already in use
netstat -ano | findstr :8000

# Use a different port
php artisan serve --port=8080
```

---

## 📱 Mobile Testing

To test on mobile devices on the same network:

1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. Start backend with host binding:
   ```bash
   php artisan serve --host=0.0.0.0
   ```

3. Start frontend with host binding:
   ```bash
   php -S 0.0.0.0:3000
   ```

4. On mobile, access:
   - Frontend: `http://YOUR_IP:3000`
   - Update `script.js` API_BASE_URL to: `http://YOUR_IP:8000/api`

---

## 🔄 Resetting the Application

### Reset Database
```bash
cd backend
php artisan migrate:fresh
```

### Clear All Cache
```bash
php artisan config:clear
php artisan cache:clear
php artisan route:clear
```

### Start Fresh
```bash
# Backend
cd backend
php artisan migrate:fresh
php artisan config:clear

# Restart server
php artisan serve
```

---

## 📊 Monitoring & Logs

### View Laravel Logs
```bash
# Windows
type backend\storage\logs\laravel.log

# Mac/Linux
tail -f backend/storage/logs/laravel.log
```

### Enable Debug Mode

In `.env`:
```env
APP_DEBUG=true
LOG_LEVEL=debug
```

### Check API Responses

Use browser DevTools:
1. Open DevTools (F12)
2. Go to Network tab
3. Filter by XHR
4. Click on requests to see responses

---

## 🎓 Learning Resources

### Understanding the Code

- **Backend**: `backend/app/Http/Controllers/`
- **Frontend**: `frontend/*.js`
- **API Routes**: `backend/routes/api.php`
- **Database**: `backend/database/migrations/`

### Key Files to Explore

1. **AirQualityController.php** - Air quality data fetching
2. **ChatController.php** - Chatbot logic
3. **dashboard.js** - Dashboard functionality
4. **map.js** - Interactive map
5. **style.css** - All styling

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Backend server running on port 8000
- [ ] Frontend server running on port 3000
- [ ] Can access landing page
- [ ] Can register new account
- [ ] Can login
- [ ] Dashboard loads with data
- [ ] Map shows markers
- [ ] Chatbot responds to messages
- [ ] Can search for cities
- [ ] Can add favorite cities

---

## 🆘 Getting Help

If you encounter issues:

1. Check this guide first
2. Review error messages in:
   - Browser console (F12)
   - Laravel logs (`storage/logs/laravel.log`)
3. Try resetting the application
4. Check the main README.md for more details

---

## 🎉 You're All Set!

Congratulations! EcoPulse is now running on your machine.

**Next Steps:**
1. Explore all features
2. Try different cities
3. Chat with Echo Bot
4. Add your favorite cities
5. Check the interactive map

**Enjoy monitoring air quality! 🌍💚**
