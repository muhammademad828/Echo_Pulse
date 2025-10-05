# 🚀 EcoPulse Deployment Guide

Complete guide for deploying EcoPulse to production.

---

## 📋 Pre-Deployment Checklist

### Backend
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrations ready
- [ ] API keys secured
- [ ] CORS configured for production domain
- [ ] Error logging enabled
- [ ] Cache configured
- [ ] Queue workers setup (if needed)

### Frontend
- [ ] API URL updated to production
- [ ] Assets optimized
- [ ] Console logs removed
- [ ] Error handling tested
- [ ] Responsive design verified
- [ ] Browser compatibility tested

### Security
- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database credentials secured
- [ ] API keys in environment variables
- [ ] CSRF protection enabled
- [ ] Rate limiting configured

---

## 🌐 Deployment Options

### Option 1: Shared Hosting (Easy)

**Suitable for**: Small to medium traffic

#### Backend (Laravel)

1. **Prepare Files**
   ```bash
   cd backend
   composer install --optimize-autoloader --no-dev
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

2. **Upload Files**
   - Upload all files via FTP/SFTP
   - Place Laravel files in root or subdirectory
   - Ensure `public` folder is web root

3. **Configure .env**
   ```env
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://yourdomain.com
   
   DB_CONNECTION=mysql
   DB_HOST=localhost
   DB_DATABASE=your_database
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   ```

4. **Set Permissions**
   ```bash
   chmod -R 755 storage
   chmod -R 755 bootstrap/cache
   ```

5. **Run Migrations**
   ```bash
   php artisan migrate --force
   ```

#### Frontend

1. **Update API URL**
   Edit `frontend/script.js`:
   ```javascript
   const API_BASE_URL = 'https://yourdomain.com/api';
   ```

2. **Upload Files**
   - Upload all frontend files to web root
   - Or subdirectory if backend is in root

---

### Option 2: VPS/Cloud Server (Recommended)

**Suitable for**: Medium to high traffic

#### Providers
- DigitalOcean
- AWS EC2
- Linode
- Vultr
- Google Cloud

#### Server Requirements
- Ubuntu 22.04 LTS (recommended)
- PHP 8.2+
- Nginx or Apache
- MySQL 8.0+ or PostgreSQL
- Composer
- Node.js (optional, for build tools)

#### Step-by-Step Setup

**1. Initial Server Setup**

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install PHP and extensions
sudo apt install php8.2 php8.2-fpm php8.2-mysql php8.2-xml php8.2-mbstring php8.2-curl php8.2-zip php8.2-gd -y

# Install Nginx
sudo apt install nginx -y

# Install MySQL
sudo apt install mysql-server -y

# Install Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
```

**2. Setup Database**

```bash
sudo mysql

CREATE DATABASE echo_pulse;
CREATE USER 'ecopulse'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON echo_pulse.* TO 'ecopulse'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**3. Deploy Backend**

```bash
# Clone repository
cd /var/www
sudo git clone https://github.com/your-repo/echo-pulse.git
cd echo-pulse/backend

# Install dependencies
composer install --optimize-autoloader --no-dev

# Setup environment
cp .env.example .env
nano .env  # Edit configuration

# Generate key
php artisan key:generate

# Run migrations
php artisan migrate --force

# Optimize
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Set permissions
sudo chown -R www-data:www-data /var/www/echo-pulse
sudo chmod -R 755 /var/www/echo-pulse/backend/storage
sudo chmod -R 755 /var/www/echo-pulse/backend/bootstrap/cache
```

**4. Configure Nginx**

```bash
sudo nano /etc/nginx/sites-available/ecopulse
```

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    root /var/www/echo-pulse/backend/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}

# Frontend
server {
    listen 80;
    server_name app.yourdomain.com;
    root /var/www/echo-pulse/frontend;

    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**5. Enable Site**

```bash
sudo ln -s /etc/nginx/sites-available/ecopulse /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**6. Setup SSL (Let's Encrypt)**

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo certbot --nginx -d app.yourdomain.com
```

**7. Setup Cron Jobs**

```bash
sudo crontab -e
```

Add:
```
* * * * * cd /var/www/echo-pulse/backend && php artisan schedule:run >> /dev/null 2>&1
```

---

### Option 3: Docker (Advanced)

**Suitable for**: Scalable deployments

#### Create Dockerfile (Backend)

```dockerfile
FROM php:8.2-fpm

# Install dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip

# Install PHP extensions
RUN docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Set working directory
WORKDIR /var/www

# Copy application
COPY . .

# Install dependencies
RUN composer install --optimize-autoloader --no-dev

# Set permissions
RUN chown -R www-data:www-data /var/www

EXPOSE 9000
CMD ["php-fpm"]
```

#### Docker Compose

```yaml
version: '3.8'

services:
  app:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: ecopulse-app
    restart: unless-stopped
    working_dir: /var/www
    volumes:
      - ./backend:/var/www
    networks:
      - ecopulse

  nginx:
    image: nginx:alpine
    container_name: ecopulse-nginx
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./backend:/var/www
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
    networks:
      - ecopulse

  db:
    image: mysql:8.0
    container_name: ecopulse-db
    restart: unless-stopped
    environment:
      MYSQL_DATABASE: echo_pulse
      MYSQL_ROOT_PASSWORD: root_password
      MYSQL_USER: ecopulse
      MYSQL_PASSWORD: password
    volumes:
      - dbdata:/var/lib/mysql
    networks:
      - ecopulse

networks:
  ecopulse:
    driver: bridge

volumes:
  dbdata:
    driver: local
```

#### Deploy with Docker

```bash
docker-compose up -d
docker-compose exec app php artisan migrate --force
docker-compose exec app php artisan config:cache
```

---

## 🔧 Production Configuration

### Backend .env

```env
APP_NAME=EcoPulse
APP_ENV=production
APP_KEY=base64:your-key-here
APP_DEBUG=false
APP_URL=https://yourdomain.com

LOG_CHANNEL=stack
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=echo_pulse
DB_USERNAME=your_username
DB_PASSWORD=your_secure_password

CACHE_DRIVER=redis
SESSION_DRIVER=redis
QUEUE_CONNECTION=redis

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

# API Keys
OPENAI_API_KEY=your_openai_key
NASA_API_KEY=your_nasa_key
```

### Frontend Configuration

Update `script.js`:
```javascript
const API_BASE_URL = 'https://api.yourdomain.com/api';
```

---

## 📊 Performance Optimization

### Backend

**1. Enable OPcache**

Edit `/etc/php/8.2/fpm/php.ini`:
```ini
opcache.enable=1
opcache.memory_consumption=256
opcache.max_accelerated_files=20000
opcache.validate_timestamps=0
```

**2. Configure Redis**

```bash
sudo apt install redis-server -y
sudo systemctl enable redis-server
```

Update `.env`:
```env
CACHE_DRIVER=redis
SESSION_DRIVER=redis
```

**3. Queue Workers**

```bash
sudo nano /etc/supervisor/conf.d/ecopulse-worker.conf
```

```ini
[program:ecopulse-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/echo-pulse/backend/artisan queue:work --sleep=3 --tries=3
autostart=true
autorestart=true
user=www-data
numprocs=2
redirect_stderr=true
stdout_logfile=/var/www/echo-pulse/backend/storage/logs/worker.log
```

```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start ecopulse-worker:*
```

### Frontend

**1. Minify Assets**

```bash
# CSS
npx clean-css-cli -o style.min.css style.css

# JavaScript
npx terser script.js -o script.min.js
```

**2. Enable Gzip**

In Nginx config:
```nginx
gzip on;
gzip_types text/css application/javascript application/json;
gzip_min_length 1000;
```

**3. Browser Caching**

```nginx
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## 🔒 Security Hardening

### SSL/TLS

```bash
# Force HTTPS
sudo certbot --nginx -d yourdomain.com --redirect
```

### Firewall

```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### Fail2Ban

```bash
sudo apt install fail2ban -y
sudo systemctl enable fail2ban
```

### Hide Server Info

In Nginx:
```nginx
server_tokens off;
```

---

## 📈 Monitoring

### Setup Logging

```bash
# Laravel logs
tail -f /var/www/echo-pulse/backend/storage/logs/laravel.log

# Nginx logs
tail -f /var/log/nginx/error.log
tail -f /var/log/nginx/access.log
```

### Health Checks

Create monitoring script:
```bash
#!/bin/bash
curl -f https://yourdomain.com/up || echo "Backend down!"
curl -f https://app.yourdomain.com || echo "Frontend down!"
```

---

## 🔄 Updates and Maintenance

### Update Application

```bash
cd /var/www/echo-pulse
git pull origin main

cd backend
composer install --optimize-autoloader --no-dev
php artisan migrate --force
php artisan config:cache
php artisan route:cache
php artisan view:cache

sudo systemctl restart php8.2-fpm
sudo systemctl restart nginx
```

### Backup

```bash
# Database backup
mysqldump -u username -p echo_pulse > backup_$(date +%Y%m%d).sql

# Files backup
tar -czf backup_$(date +%Y%m%d).tar.gz /var/www/echo-pulse
```

---

## ✅ Post-Deployment Checklist

- [ ] Application accessible via HTTPS
- [ ] API endpoints responding
- [ ] Database connected
- [ ] Authentication working
- [ ] Map loading correctly
- [ ] Chatbot responding
- [ ] No console errors
- [ ] SSL certificate valid
- [ ] Backups configured
- [ ] Monitoring setup
- [ ] Error logging working
- [ ] Performance optimized

---

## 🆘 Troubleshooting

### 500 Internal Server Error
```bash
# Check Laravel logs
tail -f storage/logs/laravel.log

# Check permissions
sudo chown -R www-data:www-data storage bootstrap/cache
```

### Database Connection Error
```bash
# Test connection
php artisan tinker
DB::connection()->getPdo();
```

### CORS Issues
```bash
# Clear config
php artisan config:clear
```

---

**Deployment Complete! 🎉**

Your EcoPulse application is now live and ready to help people monitor air quality worldwide! 🌍💚
