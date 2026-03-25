# Indian Job Portal - Django Backend

A comprehensive Django REST API backend for an Indian job portal with support for:
- Job listings and management
- Job applications
- User authentication (Admin, Recruiter, Job Seeker roles)
- Startup ideas sharing and voting

## Tech Stack

- **Backend**: Python, Django 4.2, Django REST Framework
- **Database**: MySQL (configured, change to SQLite in settings.py if needed)
- **Authentication**: Token-based authentication
- **API**: RESTful API with pagination, filtering, and searching

## Project Structure

```
indian_job_portal/
├── accounts/          # User management (registration, login, profiles)
├── jobs/              # Job listings and management
├── applications/      # Job applications
├── ideas/             # Startup ideas and voting
├── indian_job_portal/ # Main project settings
└── manage.py          # Django management script
```

## Installation & Setup

### 1. Navigate to the backend directory
```bash
cd backend/indian_job_portal
```

### 2. Create a virtual environment (optional but recommended)
```bash
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure Database

#### Option A: Using SQLite (for development)
Edit `indian_job_portal/settings.py`:
```python
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}
```

#### Option B: Using MySQL (for production)
1. Create a MySQL database:
```sql
CREATE DATABASE indian_job_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Edit `indian_job_portal/settings.py`:
```python
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": "indian_job_portal",
        "USER": "root",
        "PASSWORD": "your_password_here",
        "HOST": "localhost",
        "PORT": "3306",
        "OPTIONS": {
            "init_command": "SET sql_mode='STRICT_TRANS_TABLES'"
        }
    }
}
```

### 5. Run Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 6. Create Superuser
```bash
python manage.py createsuperuser
```

### 7. Start Development Server
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/`
Admin panel: `http://localhost:8000/admin/`

## API Endpoints

### Authentication
- `POST /api/auth/users/register/` - Register a new user
- `POST /api/auth/users/login/` - Login user
- `POST /api/auth/users/logout/` - Logout user
- `GET /api/auth/users/me/` - Get current user profile
- `PUT /api/auth/users/update_profile/` - Update user profile

### Jobs
- `GET /api/jobs/` - List all jobs
- `POST /api/jobs/` - Create a new job (Recruiter only)
- `GET /api/jobs/{id}/` - Get job details
- `PUT /api/jobs/{id}/` - Update job (Recruiter only)
- `DELETE /api/jobs/{id}/` - Delete job (Recruiter only)
- `GET /api/jobs/my_jobs/` - Get jobs posted by current recruiter
- `GET /api/jobs/{id}/applications/` - Get applications for a job

### Job Applications
- `GET /api/applications/` - List all applications
- `POST /api/applications/` - Submit a job application
- `GET /api/applications/{id}/` - Get application details
- `GET /api/applications/my_applications/` - Get applications by current user
- `GET /api/applications/received_applications/` - Get applications received (Recruiter)
- `PATCH /api/applications/{id}/update_status/` - Update application status
- `POST /api/applications/{id}/shortlist/` - Shortlist an application
- `POST /api/applications/{id}/reject/` - Reject an application

### Startup Ideas
- `GET /api/ideas/` - List all ideas
- `POST /api/ideas/` - Create a new idea
- `GET /api/ideas/{id}/` - Get idea details
- `PUT /api/ideas/{id}/` - Update idea
- `DELETE /api/ideas/{id}/` - Delete idea
- `GET /api/ideas/my_ideas/` - Get ideas by current user
- `GET /api/ideas/trending/` - Get trending ideas
- `GET /api/ideas/popular/` - Get popular ideas (by votes)
- `POST /api/ideas/{id}/vote/` - Vote on an idea
- `GET /api/ideas/{id}/votes/` - Get votes for an idea

### Votes
- `GET /api/votes/` - List all votes
- `POST /api/votes/` - Create a vote

## Features

### User Roles
- **Admin**: Full access to all features
- **Recruiter**: Post jobs, manage applications, view applicants
- **Job Seeker**: Apply to jobs, view job listings, create startup ideas

### Job Listings
- Advanced filtering (location, job type, experience level)
- Search functionality
- Salary range display
- Skills requirements
- Application tracking

### Job Applications
- Resume upload
- Cover letter submission
- Status tracking (Applied, Reviewing, Shortlisted, Interview, Accepted, Rejected)
- Bulk management for recruiters

### Startup Ideas
- Share and collaborate on startup ideas
- Category-based organization
- Community voting (upvote/downvote)
- View tracking
- Search and filter

## Authentication

The API uses Token-based authentication. To authenticate:
1. Register or login to get a token
2. Include the token in the Authorization header:
```
Authorization: Token your_token_here
```

## Filtering & Searching

### Jobs
- Filter by: city, job_type, experience_required, is_active
- Search by: title, description, company_name, skills_required

### Ideas
- Filter by: category, is_public
- Search by: title, description, problem_statement, target_market

### Applications
- Filter by: status, job

## Pagination

All list endpoints support pagination with 10 items per page.
Use `?page=2` to get the next page.

## Error Handling

The API returns appropriate HTTP status codes:
- `200 OK` - Successful GET, PUT, PATCH
- `201 Created` - Successful POST
- `204 No Content` - Successful DELETE
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Permission denied
- `404 Not Found` - Resource not found

## CORS Configuration

The API is configured to accept requests from:
- http://localhost:3000
- http://localhost:8000
- http://127.0.0.1:3000
- http://127.0.0.1:8000

Update `CORS_ALLOWED_ORIGINS` in `settings.py` for other domains.

## Project Timeline

**Phase 1**: Core backend setup ✓
- Django project structure
- Database models
- REST API endpoints
- Authentication system

**Phase 2**: Frontend development (separate repository)
- React frontend
- Redux state management
- Job listing UI
- Application portal
- Startup ideas showcase

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

This project is open-source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.
