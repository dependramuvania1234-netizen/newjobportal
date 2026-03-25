# 🚀 Indian Job Portal - Complete Backend Setup Guide

## ✅ Project Successfully Created!

Your complete Django backend for the Indian Job Portal is now ready to use.

**Server Status**: ✅ Running on http://127.0.0.1:8000/

---

## 📁 Project Structure

```
Newjobportal/
├── backend/
│   └── indian_job_portal/          # Django Project Root
│       ├── accounts/                # User Management App
│       │   ├── models.py           # User model with roles
│       │   ├── views.py            # Authentication endpoints
│       │   ├── serializers.py      # User serializers
│       │   ├── urls.py             # User routes
│       │   └── admin.py            # Django admin configuration
│       │
│       ├── jobs/                   # Job Portal App
│       │   ├── models.py           # Job model
│       │   ├── views.py            # Job endpoints
│       │   ├── serializers.py      # Job serializers
│       │   ├── urls.py             # Job routes
│       │   └── admin.py            # Django admin configuration
│       │
│       ├── applications/           # Job Applications App
│       │   ├── models.py           # Application model
│       │   ├── views.py            # Application endpoints
│       │   ├── serializers.py      # Application serializers
│       │   ├── urls.py             # Application routes
│       │   └── admin.py            # Django admin configuration
│       │
│       ├── ideas/                  # Startup Ideas App
│       │   ├── models.py           # StartupIdea and Vote models
│       │   ├── views.py            # Ideas endpoints
│       │   ├── serializers.py      # Ideas serializers
│       │   ├── urls.py             # Ideas routes
│       │   └── admin.py            # Django admin configuration
│       │
│       ├── indian_job_portal/      # Main Project Settings
│       │   ├── settings.py         # Project configuration
│       │   ├── urls.py             # Main URL router
│       │   └── wsgi.py             # WSGI configuration
│       │
│       ├── manage.py               # Django management CLI
│       ├── db.sqlite3              # SQLite database
│       ├── requirements.txt        # Python dependencies
│       ├── .env.example            # Environment variables template
│       └── README.md               # Project documentation
```

---

## 🗄️ Database Models

### 1. **User Model** (accounts/models.py)
- Custom user model extending Django's AbstractUser
- Roles: Admin, Recruiter, Job Seeker
- Fields: username, email, phone_number, city, state, profile_image, bio, is_email_verified

### 2. **Job Model** (jobs/models.py)
- Job listings with full details
- Fields: title, description, company_name, location, salary_min, salary_max
- Job types: Full Time, Part Time, Contract, Freelance, Internship
- Experience levels: Fresher, 0-1, 1-3, 3-5, 5+ years

### 3. **Application Model** (applications/models.py)
- Job applications from job seekers
- Fields: job, applicant, resume, cover_letter, status
- Status tracking: Applied, Reviewing, Shortlisted, Interview, Accepted, Rejected

### 4. **StartupIdea Model** (ideas/models.py)
- Collaborative startup ideas platform
- Fields: title, description, problem_statement, solution, category
- Categories: FinTech, EdTech, HealthTech, E-Commerce, SaaS, AI/ML

### 5. **Vote Model** (ideas/models.py)
- Voting system for ideas
- Vote types: Upvote (+1), Downvote (-1)
- Unique constraint: One vote per user per idea

---

## 🔐 Authentication & Authorization

### Authentication Methods
- **Token Authentication**: For API clients
- **Session Authentication**: For web browsers
- Login/Logout endpoints with token generation

### Role-Based Access Control
- **Admin**: Full access to all features
- **Recruiter**: Post jobs, manage applications, view applicants
- **Job Seeker**: Apply to jobs, view listings, create ideas

---

## 📡 REST API Endpoints

### Authentication Endpoints
```
POST   /api/auth/users/register/          - Register new user
POST   /api/auth/users/login/             - User login (returns token)
POST   /api/auth/users/logout/            - User logout
GET    /api/auth/users/me/                - Get current user profile
PUT    /api/auth/users/update_profile/    - Update user profile
GET    /api/auth/users/                   - List all users (admin)
```

### Job Endpoints
```
GET    /api/jobs/                         - List jobs (with pagination, filtering)
POST   /api/jobs/                         - Create job (Recruiter)
GET    /api/jobs/{id}/                    - Get job details
PUT    /api/jobs/{id}/                    - Update job (Recruiter)
DELETE /api/jobs/{id}/                    - Delete job (Recruiter)
GET    /api/jobs/my_jobs/                 - Get recruiter's jobs
GET    /api/jobs/{id}/applications/       - Get job applications
GET    /api/jobs/search/                  - Search jobs with filters
```

### Application Endpoints
```
GET    /api/applications/                 - List applications
POST   /api/applications/                 - Submit application
GET    /api/applications/{id}/            - Get application details
PATCH  /api/applications/{id}/update_status/ - Update status
GET    /api/applications/my_applications/ - Get user's applications
GET    /api/applications/received_applications/ - Get recruiter's applications
POST   /api/applications/{id}/shortlist/  - Shortlist application
POST   /api/applications/{id}/reject/     - Reject application
```

### Startup Idea Endpoints
```
GET    /api/ideas/                        - List ideas (with pagination)
POST   /api/ideas/                        - Create idea
GET    /api/ideas/{id}/                   - Get idea details
PUT    /api/ideas/{id}/                   - Update idea
DELETE /api/ideas/{id}/                   - Delete idea
GET    /api/ideas/my_ideas/               - Get user's ideas
GET    /api/ideas/trending/               - Get trending ideas
GET    /api/ideas/popular/                - Get popular ideas (by votes)
POST   /api/ideas/{id}/vote/              - Vote on idea
GET    /api/ideas/{id}/votes/             - Get votes for idea
```

### Vote Endpoints
```
GET    /api/votes/                        - List all votes
POST   /api/votes/                        - Create vote
```

---

## 🔍 Advanced Features

### Filtering & Search
- **Jobs**: Filter by city, job_type, experience_required
  - Search: title, description, company_name, skills_required
- **Ideas**: Filter by category, is_public
  - Search: title, description, problem_statement, target_market
- **Applications**: Filter by status, job

### Pagination
- Default: 10 items per page
- Usage: `?page=2` for next page

### Ordering
- Jobs: by created_at (newest), salary_max
- Applications: by applied_at, updated_at
- Ideas: by created_at, views_count

---

## 🚀 Quick Start Guide

### 1. Start the Server
Server is already running at: **http://127.0.0.1:8000/**

### 2. Access Admin Panel
```
URL: http://localhost:8000/admin/
```
Create a superuser first:
```bash
cd backend/indian_job_portal
python manage.py createsuperuser
```

### 3. Test the API
Use Postman, Curl, or any REST client:

#### Register a User
```bash
curl -X POST http://localhost:8000/api/auth/users/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "securepass123",
    "password_confirm": "securepass123",
    "first_name": "John",
    "last_name": "Doe",
    "role": "job_seeker",
    "phone_number": "9876543210",
    "city": "Bangalore"
  }'
```

#### Login User
```bash
curl -X POST http://localhost:8000/api/auth/users/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "securepass123"
  }'
```

#### Get Your Profile
```bash
curl -X GET http://localhost:8000/api/auth/users/me/ \
  -H "Authorization: Token YOUR_TOKEN_HERE"
```

#### Create a Job (Recruiter)
```bash
curl -X POST http://localhost:8000/api/jobs/ \
  -H "Authorization: Token YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior Python Developer",
    "description": "We are looking for an experienced Python developer...",
    "company_name": "Tech Startup Inc",
    "location": "Bangalore, Karnataka",
    "city": "Bangalore",
    "state": "Karnataka",
    "salary_min": 600000,
    "salary_max": 1500000,
    "job_type": "full_time",
    "experience_required": "3_5",
    "skills_required": "Python, Django, REST API, PostgreSQL"
  }'
```

#### List Jobs
```bash
curl -X GET "http://localhost:8000/api/jobs/?city=Bangalore&job_type=full_time"
```

---

## 📊 Configuration Files

### settings.py Key Configurations
- **INSTALLED_APPS**: All apps including DRF, CORS, Token Auth
- **DATABASES**: SQLite (development) / MySQL (production)
- **REST_FRAMEWORK**: Pagination, authentication, filtering
- **CORS_ALLOWED_ORIGINS**: http://localhost:3000, http://localhost:8000
- **AUTH_USER_MODEL**: Custom User model

### URL Configuration (urls.py)
```python
/api/auth/    → Accounts app (registration, login, profiles)
/api/jobs/    → Jobs app
/api/applications/ → Applications app
/api/ideas/   → Ideas app
/admin/       → Django admin panel
```

---

## 🗄️ Database Options

### Current: SQLite (Development)
- File: `backend/indian_job_portal/db.sqlite3`
- Good for development and testing
- No setup required

### Recommended: MySQL (Production)

1. **Create Database**:
```sql
CREATE DATABASE indian_job_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. **Update settings.py**:
```python
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": "indian_job_portal",
        "USER": "root",
        "PASSWORD": "your_password",
        "HOST": "localhost",
        "PORT": "3306",
        "OPTIONS": {
            "init_command": "SET sql_mode='STRICT_TRANS_TABLES'"
        }
    }
}
```

3. **Install MySQL Driver**:
```bash
pip install mysqlclient
```

4. **Run Migrations**:
```bash
python manage.py migrate
```

---

## 🛠️ Development Server Commands

### Start Server
```bash
cd backend/indian_job_portal
python manage.py runserver
```

### Create Superuser
```bash
python manage.py createsuperuser
```

### Make Migrations
```bash
python manage.py makemigrations
```

### Apply Migrations
```bash
python manage.py migrate
```

### Collect Static Files
```bash
python manage.py collectstatic
```

### Create Dummy Data
```bash
python manage.py shell
# Then create sample users, jobs, ideas, etc.
```

---

## 💾 Dependencies

All dependencies are already installed:
- Django 4.2.11
- Django REST Framework 3.14.0
- django-cors-headers 4.3.1
- django-filter 23.5
- mysqlclient 2.2.8
- Pillow 10.0.1

See `requirements.txt` for complete list.

---

## 📝 API Response Format

### Success Response
```json
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "job_seeker",
  "created_at": "2026-03-12T18:00:00Z",
  "updated_at": "2026-03-12T18:00:00Z"
}
```

### Error Response
```json
{
  "error": "Detailed error message",
  "details": {
    "field_name": ["Error message"]
  }
}
```

### Paginated Response
```json
{
  "count": 100,
  "next": "http://api.example.com/jobs/?page=2",
  "previous": null,
  "results": [...]
}
```

---

## 🔒 Security Features

✅ CORS protection configured
✅ Token-based authentication
✅ User role-based access control
✅ SQL injection prevention (ORM)
✅ CSRF protection enabled
✅ Secure password hashing
✅ Session management

---

## 📱 Frontend Integration

### React/Redux Template
```javascript
// Example API call
const token = localStorage.getItem('token');

fetch('http://localhost:8000/api/jobs/', {
  headers: {
    'Authorization': `Token ${token}`,
    'Content-Type': 'application/json'
  }
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### CORS Headers Enabled
✅ All requests from http://localhost:3000 are allowed

---

## 🎯 Next Steps

1. **Create Superuser** (for admin panel access)
   ```bash
   python manage.py createsuperuser
   ```

2. **Test API Endpoints** (use Postman or Insomniaadera)

3. **Setup MySQL** (if using for production)

4. **Create Frontend** (React/Redux application)

5. **Deploy** (Heroku, AWS, DigitalOcean, etc.)

---

## 📞 Support & Documentation

### For More Information
- Django Documentation: https://docs.djangoproject.com/
- Django REST Framework: https://www.django-rest-framework.org/
- MySQL Connection: Check README.md in backend folder

### Troubleshooting

**Port 8000 already in use**:
```bash
python manage.py runserver 8001
```

**Database connection error for MySQL**:
- Check MySQL is running
- Verify credentials in settings.py
- Ensure database is created

**Migration errors**:
```bash
python manage.py migrate --fake
python manage.py migrate
```

---

## ✨ Key Features Implemented

✅ Complete user authentication system
✅ Role-based access control (Admin, Recruiter, Job Seeker)
✅ Job portal with advanced filtering and search
✅ Application tracking system
✅ Startup ideas platform with voting
✅ RESTful API with proper error handling
✅ Token-based API authentication
✅ Django admin site with custom configuration
✅ CORS enabled for frontend integration
✅ Comprehensive logging and error handling
✅ Database models with proper relationships
✅ Pagination, filtering, and searching capabilities

---

## 🎉 Congratulations!

Your Indian Job Portal backend is now ready for development!

- **API Base URL**: http://localhost:8000/
- **Admin Panel**: http://localhost:8000/admin/
- **Database**: SQLite (in development)

Happy coding! 🚀
