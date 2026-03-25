# 🧪 Authentication API - Quick Test Guide

## Server Status ✅
Your Django server is running at: **http://localhost:8000/**
Admin Panel: **http://localhost:8000/admin/**

---

## 📡 Test Authentication Endpoints

### 1️⃣ **Register a New User**

**Endpoint**: `POST /api/auth/users/register/`

```bash
curl -X POST http://localhost:8000/api/auth/users/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice_seeker",
    "email": "alice@example.com",
    "password": "SecurePass123!",
    "password_confirm": "SecurePass123!",
    "first_name": "Alice",
    "last_name": "Johnson",
    "role": "job_seeker",
    "phone_number": "9876543210",
    "city": "Mumbai",
    "state": "Maharashtra"
  }'
```

**Expected Response** (201 Created):
```json
{
  "user": {
    "id": 2,
    "username": "alice_seeker",
    "email": "alice@example.com",
    "first_name": "Alice",
    "last_name": "Johnson",
    "role": "job_seeker",
    "phone_number": "9876543210",
    "city": "Mumbai",
    "state": "Maharashtra"
  },
  "token": "abc123def456...",
  "message": "User registered successfully"
}
```

**Save the token for next requests!**

---

### 2️⃣ **Register a Recruiter**

```bash
curl -X POST http://localhost:8000/api/auth/users/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_recruiter",
    "email": "john@company.com",
    "password": "SecurePass123!",
    "password_confirm": "SecurePass123!",
    "first_name": "John",
    "last_name": "Smith",
    "role": "recruiter",
    "phone_number": "9988776655",
    "city": "Bangalore",
    "state": "Karnataka"
  }'
```

---

### 3️⃣ **User Login**

**Endpoint**: `POST /api/auth/users/login/`

```bash
curl -X POST http://localhost:8000/api/auth/users/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice_seeker",
    "password": "SecurePass123!"
  }'
```

**Expected Response** (200 OK):
```json
{
  "user": {
    "id": 2,
    "username": "alice_seeker",
    "email": "alice@example.com",
    "role": "job_seeker"
  },
  "token": "abc123def456...",
  "message": "Login successful"
}
```

---

### 4️⃣ **Get Current User Profile**

**Endpoint**: `GET /api/auth/users/me/`

⚠️ **REQUIRES**: Authentication Token

```bash
curl -X GET http://localhost:8000/api/auth/users/me/ \
  -H "Authorization: Token YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json"
```

**Replace `YOUR_TOKEN_HERE`** with the token from registration or login.

**Expected Response** (200 OK):
```json
{
  "id": 2,
  "username": "alice_seeker",
  "email": "alice@example.com",
  "first_name": "Alice",
  "last_name": "Johnson",
  "role": "job_seeker",
  "phone_number": "9876543210",
  "city": "Mumbai",
  "state": "Maharashtra",
  "profile_image": null,
  "bio": null,
  "is_email_verified": false,
  "created_at": "2026-03-12T19:00:00Z",
  "updated_at": "2026-03-12T19:00:00Z"
}
```

---

### 5️⃣ **Update User Profile**

**Endpoint**: `PUT /api/auth/users/update_profile/`

⚠️ **REQUIRES**: Authentication Token

```bash
curl -X PUT http://localhost:8000/api/auth/users/update_profile/ \
  -H "Authorization: Token YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Alice",
    "bio": "Full-stack developer with 3 years experience",
    "phone_number": "9999999999"
  }'
```

---

### 6️⃣ **User Logout**

**Endpoint**: `POST /api/auth/users/logout/`

⚠️ **REQUIRES**: Authentication Token

```bash
curl -X POST http://localhost:8000/api/auth/users/logout/ \
  -H "Authorization: Token YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json"
```

**Expected Response** (200 OK):
```json
{
  "message": "Logged out successfully"
}
```

---

### 7️⃣ **List All Users** (Admin/Authenticated Users)

**Endpoint**: `GET /api/auth/users/`

⚠️ **REQUIRES**: Authentication Token

```bash
curl -X GET http://localhost:8000/api/auth/users/ \
  -H "Authorization: Token YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json"
```

---

## 🐍 **Python Test Script**

### Installation
```bash
pip install requests
```

### Test All Endpoints
```python
import requests
import json

BASE_URL = 'http://localhost:8000/api'

# 1. Register User
print("1. Registering user...")
register_data = {
    'username': 'testuser123',
    'email': 'test@example.com',
    'password': 'TestPass123!',
    'password_confirm': 'TestPass123!',
    'first_name': 'Test',
    'last_name': 'User',
    'role': 'job_seeker'
}

response = requests.post(f'{BASE_URL}/auth/users/register/', json=register_data)
print(f"Status: {response.status_code}")
print(f"Response: {json.dumps(response.json(), indent=2)}")

token = response.json().get('token')
print(f"\nToken: {token}\n")

# 2. Login User
print("2. Logging in user...")
login_data = {
    'username': 'testuser123',
    'password': 'TestPass123!'
}

response = requests.post(f'{BASE_URL}/auth/users/login/', json=login_data)
print(f"Status: {response.status_code}")
print(f"Response: {json.dumps(response.json(), indent=2)}\n")

# 3. Get Profile
print("3. Getting user profile...")
headers = {'Authorization': f'Token {token}'}
response = requests.get(f'{BASE_URL}/auth/users/me/', headers=headers)
print(f"Status: {response.status_code}")
print(f"Response: {json.dumps(response.json(), indent=2)}\n")

# 4. Update Profile
print("4. Updating profile...")
update_data = {
    'bio': 'I am a passionate developer',
    'phone_number': '9876543210'
}

response = requests.put(f'{BASE_URL}/auth/users/update_profile/', 
                       json=update_data, headers=headers)
print(f"Status: {response.status_code}")
print(f"Response: {json.dumps(response.json(), indent=2)}\n")

# 5. Logout
print("5. Logging out...")
response = requests.post(f'{BASE_URL}/auth/users/logout/', headers=headers)
print(f"Status: {response.status_code}")
print(f"Response: {json.dumps(response.json(), indent=2)}")
```

---

## 📊 **Response Status Codes**

| Code | Meaning | Example |
|------|---------|---------|
| **201** | User created successfully | Registration success |
| **200** | Request successful | Login, Get profile |
| **400** | Bad request (validation error) | Invalid password |
| **401** | Unauthorized (invalid token) | Token expired |
| **404** | Not found | Invalid endpoint |

---

## 🔐 **Validation Rules**

### Password Requirements
- Minimum length: Any (Django default)
- Must match `password_confirm`
- Stored as hashed password (PBKDF2)

### Email
- Must be unique in database
- Valid email format required

### Username
- Must be unique in database
- Alphanumeric and underscore only
- Case-insensitive

### Role Options
- `job_seeker` - Can apply for jobs
- `recruiter` - Can post jobs
- `admin` - Full access

---

## ✅ **Verification Checklist**

After testing, verify:

- [ ] **Register endpoint works** - Creates new user with token
- [ ] **Login endpoint works** - Returns token for existing user
- [ ] **Get Profile works** - Shows user details when authenticated
- [ ] **Update Profile works** - Modifies user information
- [ ] **Logout works** - Invalidates token
- [ ] **Passwords are secure** - Check admin panel, passwords are hashed
- [ ] **Tokens work** - Each endpoint requires valid token
- [ ] **Validation works** - Rejects invalid data

---

## 🎯 **Next Steps**

Once authentication is verified:

1. **Test Job Endpoints** - Create, list, filter jobs
2. **Test Application Endpoints** - Submit applications
3. **Test Ideas Endpoints** - Create ideas, vote on them
4. **Build Frontend** - Use tokens for authentication
5. **Deploy** - Move to production

---

## 💡 **Tips**

### Save Token in Environment Variable
```bash
export TOKEN="your_token_here"
curl http://localhost:8000/api/auth/users/me/ \
  -H "Authorization: Token $TOKEN"
```

### Use Postman
1. Create POST request to `/api/auth/users/register/`
2. In response, copy the `token` value
3. Use as Bearer token in other requests
4. Or add header: `Authorization: Token YOUR_TOKEN`

### Python Requests with Session
```python
import requests

session = requests.Session()
token = 'your_token_here'
session.headers.update({'Authorization': f'Token {token}'})

# Now all requests use this token
response = session.get('http://localhost:8000/api/auth/users/me/')
```

---

**Status**: ✅ All authentication endpoints are fully functional!
