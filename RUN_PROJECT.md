# ⚡ تشغيل مشروع EcoPulse

## 🚀 الطريقة السريعة (موصى بها)

### Windows:
```bash
# انقر مرتين على هذا الملف:
START_PROJECT.bat
```

---

## 📋 الطريقة اليدوية

### الخطوة 1️⃣: تشغيل Backend

افتح Terminal الأول:

```bash
cd backend
php artisan migrate
php artisan serve
```

✅ **Backend يعمل على:** http://localhost:8000

---

### الخطوة 2️⃣: تشغيل Frontend

افتح Terminal الثاني:

```bash
cd frontend
php -S localhost:3000
```

✅ **Frontend يعمل على:** http://localhost:3000

---

### الخطوة 3️⃣: افتح المتصفح

اذهب إلى: **http://localhost:3000**

---

## ✅ التحقق من التشغيل

### اختبار Backend:
```bash
curl http://localhost:8000/up
```

### اختبار API:
```bash
curl "http://localhost:8000/api/air-quality?lat=30.0444&lon=31.2357"
```

### اختبار Frontend:
افتح المتصفح على: http://localhost:3000

---

## 🎯 الاستخدام

1. **جرب Demo** (بدون تسجيل):
   - اذهب إلى http://localhost:3000/demo.html
   - ابحث عن أي مدينة

2. **أنشئ حساب**:
   - اضغط "Get Started"
   - سجل بياناتك
   - ستدخل تلقائياً للـ Dashboard

3. **استكشف المميزات**:
   - Dashboard: معلومات جودة الهواء
   - Map: خريطة تفاعلية
   - Chatbot: اسأل عن البيئة

---

## 🐛 حل المشاكل

### المشكلة: "Port already in use"

**Backend:**
```bash
php artisan serve --port=8080
```
ثم عدّل في `frontend/script.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

**Frontend:**
```bash
php -S localhost:4000
```

### المشكلة: "Migration failed"
```bash
cd backend
php artisan migrate:fresh
```

### المشكلة: "CORS error"
```bash
cd backend
php artisan config:clear
php artisan serve
```

---

## 📞 المساعدة

- اقرأ: `QUICK_START.txt`
- اقرأ: `HOW_TO_RUN.md`
- تحقق من: Browser Console (F12)
- تحقق من: `backend/storage/logs/laravel.log`

---

**🎉 استمتع باستخدام EcoPulse!**
