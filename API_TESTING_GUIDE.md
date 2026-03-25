# API Testing Guide - Indian Job Portal

This guide provides examples of how to interact with the Indian Job Portal API using curl, Python, or Postman.

## Base URL
```
http://localhost:8000/api/
```

## Authentication
All authenticated endpoints require a token:
```
Authorization: Token YOUR_TOKEN_HERE
```

---

## 1. User Authentication

### 1.1 Register a New User
```bash
curl -X POST http://localhost:8000/api/auth/users/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_recruiter",
    "email": "john@company.com",
    "password": "secure123pass",
    "password_confirm": "secure123pass",
    "first_name": "John",
    "last_name": "Smith",
    "role": "recruiter",
    "phone_number": "9876543210",
    "city": "Bangalore",
    "state": "Karnataka"
  }'
```

**Response**: 
```json
{
  "user": {
    "id": 1,
    "username": "john_recruiter",
    "email": "john@company.com",
    "role": "recruiter",
    "phone_number": "9876543210",
    "city": "Bangalore",
    "state": "Karnataka",
    "is_email_verified": false
  },
  "token": "abc123def456...",
  "message": "User registered successfully"
}
```

### 1.2 User Login
```bash
curl -X POST http://localhost:8000/api/auth/users/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_recruiter",
    "password": "secure123pass"
  }'
```

### 1.3 Get Current User Profile
```bash
curl -X GET http://localhost:8000/api/auth/users/me/ \
  -H "Authorization: Token your_token_here"
```

### 1.4 Update User Profile
```bash
curl -X PUT http://localhost:8000/api/auth/users/update_profile/ \
  -H "Authorization: Token your_token_here" \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Jonathan",
    "bio": "Experienced recruiter with 10 years in tech",
    "phone_number": "9999999999"
  }'
```

### 1.5 User Logout
```bash
curl -X POST http://localhost:8000/api/auth/users/logout/ \
  -H "Authorization: Token your_token_here"
```

---

## 2. Job Management

### 2.1 Create a Job (Recruiter Only)
```bash
curl -X POST http://localhost:8000/api/jobs/ \
  -H "Authorization: Token recruiter_token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior Full Stack Developer",
    "description": "We are looking for a Senior Full Stack Developer with expertise in React and Django. You will be responsible for developing and maintaining our web applications.",
    "company_name": "Tech Innovations Ltd",
    "location": "Bangalore, Karnataka",
    "city": "Bangalore",
    "state": "Karnataka",
    "salary_min": 800000,
    "salary_max": 1500000,
    "job_type": "full_time",
    "experience_required": "3_5",
    "skills_required": "React, Django, JavaScript, Python, PostgreSQL, REST API, Git"
  }'
```

### 2.2 List All Jobs (with Filtering)
```bash
# Get all jobs
curl -X GET http://localhost:8000/api/jobs/

# Filter by city
curl -X GET "http://localhost:8000/api/jobs/?city=Bangalore"

# Filter by job type
curl -X GET "http://localhost:8000/api/jobs/?job_type=full_time"

# Filter by experience level
curl -X GET "http://localhost:8000/api/jobs/?experience_required=3_5"

# Multiple filters
curl -X GET "http://localhost:8000/api/jobs/?city=Bangalore&job_type=full_time&experience_required=1_3"

# Search by keywords
curl -X GET "http://localhost:8000/api/jobs/?search=Django"

# Pagination
curl -X GET "http://localhost:8000/api/jobs/?page=2"
```

### 2.3 Get Job Details
```bash
curl -X GET http://localhost:8000/api/jobs/1/
```

**Response**:
```json
{
  "id": 1,
  "recruiter": {
    "id": 1,
    "username": "john_recruiter",
    "email": "john@company.com",
    "first_name": "John",
    "last_name": "Smith",
    "role": "recruiter"
  },
  "title": "Senior Full Stack Developer",
  "description": "We are looking for...",
  "company_name": "Tech Innovations Ltd",
  "location": "Bangalore, Karnataka",
  "city": "Bangalore",
  "state": "Karnataka",
  "salary_min": 800000,
  "salary_max": 1500000,
  "job_type": "full_time",
  "experience_required": "3_5",
  "skills_required": "React, Django,...",
  "is_active": true,
  "applications_count": 5,
  "created_at": "2026-03-12T18:00:00Z",
  "updated_at": "2026-03-12T18:00:00Z"
}
```

### 2.4 Update a Job
```bash
curl -X PUT http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token recruiter_token" \
  -H "Content-Type: application/json" \
  -d '{
    "salary_max": 2000000,
    "is_active": true
  }'
```

### 2.5 Delete a Job
```bash
curl -X DELETE http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token recruiter_token"
```

### 2.6 Get My Posted Jobs (Recruiter)
```bash
curl -X GET http://localhost:8000/api/jobs/my_jobs/ \
  -H "Authorization: Token recruiter_token"
```

### 2.7 Get Applications for a Job
```bash
curl -X GET http://localhost:8000/api/jobs/1/applications/ \
  -H "Authorization: Token recruiter_token"
```

---

## 3. Job Applications

### 3.1 Submit a Job Application
```bash
curl -X POST http://localhost:8000/api/applications/ \
  -H "Authorization: Token jobseeker_token" \
  -H "Content-Type: application/json" \
  -d '{
    "job_id": 1,
    "cover_letter": "I am very interested in this position. I have 5 years of experience in full-stack development with Django and React. I believe my skills align perfectly with your requirements."
  }'
```

**Note**: Resume can be uploaded as multipart form data if needed.

### 3.2 List Applications
```bash
# Get all applications you can access
curl -X GET http://localhost:8000/api/applications/ \
  -H "Authorization: Token your_token"

# Filter by status
curl -X GET "http://localhost:8000/api/applications/?status=applied" \
  -H "Authorization: Token your_token"

# Filter by job
curl -X GET "http://localhost:8000/api/applications/?job=1" \
  -H "Authorization: Token your_token"
```

### 3.3 Get My Applications (Job Seeker)
```bash
curl -X GET http://localhost:8000/api/applications/my_applications/ \
  -H "Authorization: Token jobseeker_token"
```

### 3.4 Get Received Applications (Recruiter)
```bash
curl -X GET http://localhost:8000/api/applications/received_applications/ \
  -H "Authorization: Token recruiter_token"
```

### 3.5 Get Application Details
```bash
curl -X GET http://localhost:8000/api/applications/1/ \
  -H "Authorization: Token your_token"
```

### 3.6 Update Application Status
```bash
curl -X PATCH http://localhost:8000/api/applications/1/update_status/ \
  -H "Authorization: Token recruiter_token" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "shortlisted"
  }'
```

**Valid Status Values**:
- `applied` - Initial application
- `reviewing` - Under review
- `shortlisted` - Shortlisted for interview
- `interview` - Interview scheduled
- `accepted` - Offer extended
- `rejected` - Application rejected

### 3.7 Shortlist an Application
```bash
curl -X POST http://localhost:8000/api/applications/1/shortlist/ \
  -H "Authorization: Token recruiter_token"
```

### 3.8 Reject an Application
```bash
curl -X POST http://localhost:8000/api/applications/1/reject/ \
  -H "Authorization: Token recruiter_token"
```

---

## 4. Startup Ideas

### 4.1 Create a Startup Idea
```bash
curl -X POST http://localhost:8000/api/ideas/ \
  -H "Authorization: Token user_token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "AI-Powered Resume Parser",
    "description": "An intelligent platform that uses AI to parse, analyze, and organize resume data for recruiters",
    "category": "aiml",
    "target_market": "Recruiters and HR managers in India",
    "problem_statement": "Manual resume parsing is time-consuming and error-prone",
    "solution": "Use NLP and AI to automatically extract and categorize resume information",
    "market_size": "50000000",
    "is_public": true
  }'
```

### 4.2 List All Ideas
```bash
# Get all public ideas
curl -X GET http://localhost:8000/api/ideas/

# Filter by category
curl -X GET "http://localhost:8000/api/ideas/?category=aiml"

# Search ideas
curl -X GET "http://localhost:8000/api/ideas/?search=Resume"

# Get trending ideas
curl -X GET http://localhost:8000/api/ideas/trending/

# Get popular ideas (by votes)
curl -X GET http://localhost:8000/api/ideas/popular/
```

### 4.3 Get Idea Details
```bash
curl -X GET http://localhost:8000/api/ideas/1/
```

### 4.4 Get My Ideas
```bash
curl -X GET http://localhost:8000/api/ideas/my_ideas/ \
  -H "Authorization: Token your_token"
```

### 4.5 Vote on an Idea
```bash
# Upvote
curl -X POST http://localhost:8000/api/ideas/1/vote/ \
  -H "Authorization: Token your_token" \
  -H "Content-Type: application/json" \
  -d '{
    "vote": 1
  }'

# Downvote
curl -X POST http://localhost:8000/api/ideas/1/vote/ \
  -H "Authorization: Token your_token" \
  -H "Content-Type: application/json" \
  -d '{
    "vote": -1
  }'
```

### 4.6 Get Votes on an Idea
```bash
curl -X GET http://localhost:8000/api/ideas/1/votes/
```

### 4.7 Update an Idea
```bash
curl -X PUT http://localhost:8000/api/ideas/1/ \
  -H "Authorization: Token your_token" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Updated description",
    "market_size": "100000000"
  }'
```

### 4.8 Delete an Idea
```bash
curl -X DELETE http://localhost:8000/api/ideas/1/ \
  -H "Authorization: Token your_token"
```

---

## Python Examples

### Using Python's requests library:

```python
import requests
import json

BASE_URL = 'http://localhost:8000/api'

# Register a user
def register_user():
    url = f'{BASE_URL}/auth/users/register/'
    data = {
        'username': 'alice_seeker',
        'email': 'alice@example.com',
        'password': 'secure123',
        'password_confirm': 'secure123',
        'first_name': 'Alice',
        'last_name': 'Johnson',
        'role': 'job_seeker'
    }
    response = requests.post(url, json=data)
    return response.json()

# Login user
def login_user(username, password):
    url = f'{BASE_URL}/auth/users/login/'
    data = {'username': username, 'password': password}
    response = requests.post(url, json=data)
    return response.json()['token']

# Get jobs
def get_jobs(city='Bangalore'):
    url = f'{BASE_URL}/jobs/'
    params = {'city': city}
    response = requests.get(url, params=params)
    return response.json()

# Create a job application
def apply_for_job(token, job_id, cover_letter):
    url = f'{BASE_URL}/applications/'
    headers = {'Authorization': f'Token {token}'}
    data = {
        'job_id': job_id,
        'cover_letter': cover_letter
    }
    response = requests.post(url, json=data, headers=headers)
    return response.json()

# Usage
if __name__ == '__main__':
    # Register and login
    register_user()
    token = login_user('alice_seeker', 'secure123')
    
    # Get jobs
    jobs = get_jobs('Bangalore')
    print(f"Found {jobs['count']} jobs in Bangalore")
    
    # Apply for first job
    if jobs['results']:
        job_id = jobs['results'][0]['id']
        result = apply_for_job(token, job_id, "I'm interested in this position!")
        print(result)
```

---

## Common HTTP Status Codes

- **200 OK** - Successful GET, PUT, PATCH request
- **201 Created** - Successful POST request
- **204 No Content** - Successful DELETE request
- **400 Bad Request** - Invalid input data
- **401 Unauthorized** - Missing or invalid authentication token
- **403 Forbidden** - Authentication exists but insufficient permissions
- **404 Not Found** - Resource not found
- **409 Conflict** - Duplicate entry (e.g., applying twice to same job)
- **500 Internal Server Error** - Server error

---

## Error Response Example

```json
{
  "detail": "Not found."
}
```

Or with field-specific errors:

```json
{
  "password": [
    "This field is required."
  ],
  "username": [
    "A user with that username already exists."
  ]
}
```

---

## Tips for Testing

1. **Use Postman** for interactive API testing
2. **Save tokens** in environment variables for easier testing
3. **Enable JSON formatting** for better readability
4. **Test pagination** with different page numbers
5. **Test filtering** with various combinations
6. **Check both admin and user access** for authorization

Happy testing! 🧪
