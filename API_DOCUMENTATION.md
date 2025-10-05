# 📡 EcoPulse API Documentation

Complete API reference for EcoPulse backend.

**Base URL**: `http://localhost:8000/api`

---

## 🔐 Authentication

EcoPulse uses Laravel Sanctum for token-based authentication.

### Headers

**For Public Endpoints:**
```
Accept: application/json
Content-Type: application/json
```

**For Protected Endpoints:**
```
Accept: application/json
Content-Type: application/json
Authorization: Bearer {token}
```

---

## 📋 Endpoints

### Authentication Endpoints

#### Register User

Create a new user account.

**Endpoint:** `POST /api/register`

**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2025-01-01T00:00:00.000000Z",
    "updated_at": "2025-01-01T00:00:00.000000Z"
  },
  "token": "1|abc123def456..."
}
```

**Validation Rules:**
- `name`: required, string, max 255 characters
- `email`: required, valid email, unique
- `password`: required, min 8 characters, must match confirmation

---

#### Login User

Authenticate and receive access token.

**Endpoint:** `POST /api/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  },
  "token": "2|xyz789abc123..."
}
```

**Error Response (422):**
```json
{
  "message": "The provided credentials are incorrect.",
  "errors": {
    "email": ["The provided credentials are incorrect."]
  }
}
```

---

#### Logout User

Revoke current access token.

**Endpoint:** `POST /api/logout`

**Access:** Protected

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

#### Get Current User

Get authenticated user information.

**Endpoint:** `GET /api/user`

**Access:** Protected

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2025-01-01T00:00:00.000000Z"
  }
}
```

---

#### Update User Profile

Update authenticated user's profile.

**Endpoint:** `PUT /api/user/profile`

**Access:** Protected

**Request Body:**
```json
{
  "name": "John Smith",
  "email": "john.smith@example.com",
  "password": "newpassword123",
  "password_confirmation": "newpassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "name": "John Smith",
    "email": "john.smith@example.com"
  }
}
```

---

### Air Quality Endpoints

#### Get Air Quality Data

Get air quality data for a specific location.

**Endpoint:** `GET /api/air-quality`

**Access:** Public

**Query Parameters:**
- `lat` (required): Latitude
- `lon` (required): Longitude
- `city` (optional): City name

**Example:**
```
GET /api/air-quality?lat=30.0444&lon=31.2357&city=Cairo
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "aqi": 85,
    "quality": "Moderate",
    "pm25": 25.5,
    "pm10": 38.2,
    "co": 4.5,
    "no2": 15.3,
    "o3": 45.8,
    "so2": 8.2,
    "last_updated": "2025-01-01T12:00:00Z",
    "location": "Cairo, Egypt"
  }
}
```

**Data Fields:**
- `aqi`: Air Quality Index (0-500)
- `quality`: Text description (Good, Moderate, Unhealthy, etc.)
- `pm25`: PM2.5 concentration (μg/m³)
- `pm10`: PM10 concentration (μg/m³)
- `co`: Carbon Monoxide (μg/m³)
- `no2`: Nitrogen Dioxide (μg/m³)
- `o3`: Ozone (μg/m³)
- `so2`: Sulfur Dioxide (μg/m³)

---

#### Get Multiple Locations

Get air quality data for multiple locations at once.

**Endpoint:** `POST /api/air-quality/multiple`

**Access:** Public

**Request Body:**
```json
{
  "locations": [
    {
      "lat": 30.0444,
      "lon": 31.2357,
      "city": "Cairo"
    },
    {
      "lat": 40.7128,
      "lon": -74.0060,
      "city": "New York"
    }
  ]
}
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "city": "Cairo",
      "lat": 30.0444,
      "lon": 31.2357,
      "data": {
        "aqi": 85,
        "quality": "Moderate",
        "pm25": 25.5,
        ...
      }
    },
    {
      "city": "New York",
      "lat": 40.7128,
      "lon": -74.0060,
      "data": {
        "aqi": 45,
        "quality": "Good",
        "pm25": 12.3,
        ...
      }
    }
  ]
}
```

---

#### Get Air Quality History

Get user's air quality search history.

**Endpoint:** `GET /api/air-quality/history`

**Access:** Protected

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "city_name": "Cairo",
      "latitude": 30.0444,
      "longitude": 31.2357,
      "aqi": 85,
      "pm25": 25.5,
      "measured_at": "2025-01-01T12:00:00Z",
      "created_at": "2025-01-01T12:00:00Z"
    }
  ]
}
```

---

### Favorite Cities Endpoints

#### Get Favorite Cities

Get all favorite cities for authenticated user.

**Endpoint:** `GET /api/favorites`

**Access:** Protected

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "city_name": "Cairo",
      "country": "Egypt",
      "latitude": 30.0444,
      "longitude": 31.2357,
      "created_at": "2025-01-01T00:00:00Z"
    }
  ]
}
```

---

#### Add Favorite City

Add a city to user's favorites.

**Endpoint:** `POST /api/favorites`

**Access:** Protected

**Request Body:**
```json
{
  "city_name": "Cairo",
  "country": "Egypt",
  "latitude": 30.0444,
  "longitude": 31.2357
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "City added to favorites",
  "data": {
    "id": 1,
    "user_id": 1,
    "city_name": "Cairo",
    "country": "Egypt",
    "latitude": 30.0444,
    "longitude": 31.2357
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "City already in favorites"
}
```

---

#### Remove Favorite City

Remove a city from favorites.

**Endpoint:** `DELETE /api/favorites/{id}`

**Access:** Protected

**Response (200):**
```json
{
  "success": true,
  "message": "City removed from favorites"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Favorite city not found"
}
```

---

### Chat Endpoints

#### Send Chat Message

Send a message to the chatbot.

**Endpoint:** `POST /api/chat`

**Access:** Public (saves to history if authenticated)

**Request Body:**
```json
{
  "message": "What is PM2.5?",
  "session_id": "session_123456"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "What is PM2.5?",
    "response": "PM2.5 refers to fine particulate matter with a diameter of 2.5 micrometers or less. These tiny particles can penetrate deep into the lungs and even enter the bloodstream, causing serious health issues including respiratory and cardiovascular problems.",
    "session_id": "session_123456"
  }
}
```

---

#### Get Chat History

Get chat history for authenticated user.

**Endpoint:** `GET /api/chat/history`

**Access:** Protected

**Query Parameters:**
- `session_id` (optional): Filter by session

**Example:**
```
GET /api/chat/history?session_id=session_123456
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "message": "What is PM2.5?",
      "response": "PM2.5 refers to fine particulate matter...",
      "session_id": "session_123456",
      "created_at": "2025-01-01T12:00:00Z"
    }
  ]
}
```

---

## 🔢 Status Codes

- **200 OK**: Request successful
- **201 Created**: Resource created successfully
- **401 Unauthorized**: Missing or invalid token
- **404 Not Found**: Resource not found
- **409 Conflict**: Resource already exists
- **422 Unprocessable Entity**: Validation error
- **500 Internal Server Error**: Server error

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","password_confirmation":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Air Quality
```bash
curl "http://localhost:8000/api/air-quality?lat=30.0444&lon=31.2357"
```

### Add Favorite (with token)
```bash
curl -X POST http://localhost:8000/api/favorites \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"city_name":"Cairo","country":"Egypt","latitude":30.0444,"longitude":31.2357}'
```

---

## 📊 Rate Limiting

Currently no rate limiting is implemented. For production:
- Consider implementing rate limiting
- Cache frequently requested data
- Use queue for heavy operations

---

## 🔒 Security Notes

1. **Always use HTTPS in production**
2. **Never expose API keys in frontend code**
3. **Validate all inputs on server side**
4. **Use environment variables for sensitive data**
5. **Implement rate limiting for production**

---

## 🐛 Error Handling

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": {
    "field": ["Error details"]
  }
}
```

---

**API Version**: 1.0  
**Last Updated**: 2025-01-01
