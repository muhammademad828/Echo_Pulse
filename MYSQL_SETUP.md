# 🗄️ إعداد MySQL لمشروع EcoPulse

## 📋 الخطوات المطلوبة

### 1️⃣ تأكد من تشغيل MySQL على البورت 3307

تحقق من أن MySQL يعمل:
```bash
mysql -u root -p --port=3307
```

---

### 2️⃣ إنشاء قاعدة البيانات

افتح MySQL وقم بتنفيذ:

```sql
CREATE DATABASE echo_pulse CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

أو من سطر الأوامر:
```bash
mysql -u root -p --port=3307 -e "CREATE DATABASE echo_pulse CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

---

### 3️⃣ تحديث ملف .env

تأكد من أن ملف `backend/.env` يحتوي على:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3307
DB_DATABASE=echo_pulse
DB_USERNAME=root
DB_PASSWORD=your_password_here
```

**⚠️ مهم:** ضع كلمة المرور الخاصة بـ MySQL في `DB_PASSWORD`

---

### 4️⃣ تشغيل المشروع

#### الطريقة الأولى (موصى بها):
```bash
# انقر مرتين على:
START_WITH_MYSQL.bat
```

#### الطريقة اليدوية:

**Terminal 1 (Backend):**
```bash
cd backend
php artisan migrate
php artisan serve
```

**Terminal 2 (Frontend):**
```bash
cd frontend
php -S localhost:3000
```

---

## 🔧 حل المشاكل

### المشكلة: "SQLSTATE[HY000] [2002] Connection refused"

**الحل:**
1. تأكد من تشغيل MySQL
2. تحقق من البورت (3307)
3. تحقق من اسم المستخدم وكلمة المرور

```bash
# تحقق من MySQL
mysql -u root -p --port=3307
```

---

### المشكلة: "Access denied for user 'root'@'localhost'"

**الحل:**
1. تحقق من كلمة المرور في `.env`
2. جرب بدون كلمة مرور (اتركها فارغة)

```env
DB_PASSWORD=
```

---

### المشكلة: "Unknown database 'echo_pulse'"

**الحل:**
أنشئ قاعدة البيانات:
```sql
CREATE DATABASE echo_pulse;
```

---

### المشكلة: "Can't connect to MySQL server on port 3307"

**الحل:**
1. تأكد من أن MySQL يعمل على البورت 3307
2. تحقق من ملف تكوين MySQL (`my.ini` أو `my.cnf`)
3. أعد تشغيل MySQL

---

## ✅ التحقق من الإعداد

بعد الإعداد، تحقق من:

```bash
cd backend
php artisan migrate:status
```

يجب أن ترى قائمة بجداول قاعدة البيانات.

---

## 📊 الجداول المتوقعة

بعد تشغيل Migrations، ستحصل على:

1. **users** - المستخدمين
2. **favorite_cities** - المدن المفضلة
3. **air_quality_history** - سجل البحث
4. **chat_messages** - رسائل الدردشة
5. **migrations** - سجل Migrations
6. **cache** - التخزين المؤقت
7. **sessions** - الجلسات

---

## 🔄 إعادة تعيين قاعدة البيانات

إذا أردت البدء من جديد:

```bash
cd backend
php artisan migrate:fresh
```

**⚠️ تحذير:** هذا سيحذف جميع البيانات!

---

## 📝 ملاحظات

### استخدام SQLite بدلاً من MySQL

إذا أردت العودة لـ SQLite، عدّل `.env`:

```env
DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite
```

ثم:
```bash
php artisan migrate:fresh
```

---

## 🎯 الخطوات السريعة

```bash
# 1. إنشاء قاعدة البيانات
mysql -u root -p --port=3307 -e "CREATE DATABASE echo_pulse;"

# 2. تحديث .env
# عدّل DB_PASSWORD في backend/.env

# 3. تشغيل المشروع
START_WITH_MYSQL.bat
```

---

## 📞 المساعدة

إذا واجهت مشاكل:

1. تحقق من سجلات Laravel:
   ```
   backend/storage/logs/laravel.log
   ```

2. اختبر اتصال MySQL:
   ```bash
   php artisan tinker
   DB::connection()->getPdo();
   ```

3. تحقق من إعدادات `.env`

---

**✅ بعد الإعداد، المشروع جاهز للاستخدام!**

افتح المتصفح: **http://localhost:3000**
