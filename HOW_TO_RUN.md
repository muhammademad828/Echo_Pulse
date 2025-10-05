# 🚀 How to Run EcoPulse

## ⚡ Super Quick Start (Recommended)

### Windows Users

**Double-click this file:**
```
START_PROJECT.bat
```

This will automatically:
- ✅ Check requirements
- ✅ Setup backend
- ✅ Run migrations
- ✅ Start both servers
- ✅ Open in browser

---

## 📋 Manual Setup (Step by Step)

### Step 1: Open Two Terminals

You need **two separate terminal windows**.

### Step 2: Start Backend (Terminal 1)

```bash
# Navigate to backend
cd backend

# Run database migrations
php artisan migrate

# Start Laravel server
php artisan serve
```

**Expected output:**
```
INFO  Server running on [http://127.0.0.1:8000]
```

✅ **Backend is now running!**

### Step 3: Start Frontend (Terminal 2)

```bash
# Navigate to frontend
cd frontend

# Start PHP server
php -S localhost:3000
```

**Expected output:**
```
PHP 8.2.x Development Server (http://localhost:3000) started
```

✅ **Frontend is now running!**

### Step 4: Open Browser

Go to: **http://localhost:3000**

🎉 **You're done!**

---

## 🌐 Accessing the Application

### URLs

- **Frontend (User Interface)**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **API Health Check**: http://localhost:8000/up

### Pages

- **Landing Page**: http://localhost:3000/index.html
- **Demo**: http://localhost:3000/demo.html
- **Login**: http://localhost:3000/login.html
- **Register**: http://localhost:3000/register.html
- **Dashboard**: http://localhost:3000/dashboard.html (requires login)
- **Map**: http://localhost:3000/map.html (requires login)
- **Chatbot**: http://localhost:3000/chatbot.html (requires login)

---

## 🎯 First Time Usage

### Try Demo (No Account)

1. Go to http://localhost:3000
2. Click **"Demo"** in navigation
3. Search for any city
4. View air quality data

### Create Account

1. Click **"Get Started"** or **"Register"**
2. Fill in:
   - Name
   - Email
   - Password (min 8 characters)
3. Click **"Create Account"**
4. Automatically logged in to dashboard

### Explore Features

After logging in:

1. **Dashboard**:
   - View current AQI
   - See 7-day forecast
   - Add favorite cities

2. **Map**:
   - Explore global air quality
   - Click markers for details
   - Search locations

3. **Chatbot**:
   - Ask about air quality
   - Learn about pollutants
   - Get health tips

---

## 🔧 Alternative Methods

### Method 1: Python HTTP Server

```bash
# Frontend
cd frontend
python -m http.server 3000
```

### Method 2: Node.js http-server

```bash
# Frontend
cd frontend
npx http-server -p 3000
```

### Method 3: Direct File Access

Simply open `frontend/index.html` in your browser.

**Note**: Some features may not work without a server.

---

## 🐛 Troubleshooting

### Problem: "Port already in use"

**Backend:**
```bash
php artisan serve --port=8080
```

Then update `frontend/script.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

**Frontend:**
```bash
php -S localhost:4000
```

### Problem: "Migration failed"

```bash
cd backend
php artisan migrate:fresh
```

### Problem: "CORS error"

```bash
cd backend
php artisan config:clear
php artisan serve
```

### Problem: "Class not found"

```bash
cd backend
composer install
php artisan config:clear
```

### Problem: "Database not found"

```bash
cd backend
type nul > database\database.sqlite  # Windows
# OR
touch database/database.sqlite       # Mac/Linux
php artisan migrate
```

---

## 📱 Testing on Mobile

### Same Network Access

1. Find your computer's IP:
   ```bash
   ipconfig  # Windows
   ifconfig  # Mac/Linux
   ```

2. Start backend with host:
   ```bash
   php artisan serve --host=0.0.0.0
   ```

3. Start frontend with host:
   ```bash
   php -S 0.0.0.0:3000
   ```

4. Update `frontend/script.js`:
   ```javascript
   const API_BASE_URL = 'http://YOUR_IP:8000/api';
   ```

5. On mobile, access:
   ```
   http://YOUR_IP:3000
   ```

---

## 🔄 Restarting the Application

### Stop Servers

Press `Ctrl + C` in both terminal windows.

### Start Again

Run the same commands:

**Terminal 1:**
```bash
cd backend
php artisan serve
```

**Terminal 2:**
```bash
cd frontend
php -S localhost:3000
```

---

## 🧹 Cleaning Up

### Clear Cache

```bash
cd backend
php artisan config:clear
php artisan cache:clear
php artisan route:clear
```

### Reset Database

```bash
cd backend
php artisan migrate:fresh
```

**Warning**: This deletes all data!

---

## 📊 Checking Status

### Backend Status

```bash
curl http://localhost:8000/up
```

Expected: `{"status":"ok"}`

### API Test

```bash
curl "http://localhost:8000/api/air-quality?lat=30.0444&lon=31.2357"
```

Expected: JSON with air quality data

### Frontend Test

Open http://localhost:3000 in browser.

---

## 🎓 Development Tips

### Watch Logs

**Laravel Logs:**
```bash
# Windows
type backend\storage\logs\laravel.log

# Mac/Linux
tail -f backend/storage/logs/laravel.log
```

**Browser Console:**
- Press `F12`
- Go to Console tab
- Watch for errors

### Debug Mode

In `backend/.env`:
```env
APP_DEBUG=true
LOG_LEVEL=debug
```

---

## 📚 Next Steps

After running the application:

1. ✅ Read `QUICK_START.txt` for usage guide
2. ✅ Check `README.md` for full documentation
3. ✅ Review `API_DOCUMENTATION.md` for API details
4. ✅ Explore `FEATURES.md` for feature list

---

## 🆘 Still Having Issues?

### Check These:

1. ✅ PHP version 8.2 or higher
   ```bash
   php -v
   ```

2. ✅ Composer installed
   ```bash
   composer -V
   ```

3. ✅ Both servers running
   - Backend on port 8000
   - Frontend on port 3000

4. ✅ No firewall blocking ports

5. ✅ Browser console for errors (F12)

### Common Solutions:

```bash
# Reinstall dependencies
cd backend
composer install

# Clear everything
php artisan config:clear
php artisan cache:clear
php artisan route:clear

# Fresh start
php artisan migrate:fresh

# Restart servers
php artisan serve
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Backend running on http://localhost:8000
- [ ] Frontend running on http://localhost:3000
- [ ] Landing page loads
- [ ] Can register new account
- [ ] Can login
- [ ] Dashboard shows data
- [ ] Map displays markers
- [ ] Chatbot responds
- [ ] Can search cities
- [ ] Can add favorites

---

## 🎉 Success!

If all checks pass, you're ready to use EcoPulse!

**Enjoy monitoring air quality! 🌍💚**

---

## 📞 Support

- Check documentation files
- Review error messages
- Check Laravel logs
- Open browser console (F12)

---

**EcoPulse** - Know Your Air Quality, Right Now
