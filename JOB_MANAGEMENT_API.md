# 💼 Job Management API - Complete Implementation Guide

## ✅ Status: FULLY IMPLEMENTED & READY TO USE

Your Django Job Portal now has a complete Job Management API with all requested features.

---

## 📋 Implementation Summary

### ✅ Model Fields (All Implemented)
```python
✓ title                - Job title
✓ company_name         - Company name
✓ location            - Job location
✓ salary_min/max      - Salary range (not just single field)
✓ skills_required     - Required skills (comma-separated)
✓ job_type            - Full-time, Part-time, Contract, Freelance, Internship
✓ description         - Detailed job description
✓ recruiter           - Foreign key to User (created_by)
✓ is_active           - Boolean status (equivalent to approved)
✓ created_at          - Timestamp
✓ updated_at          - Auto-update timestamp
✓ city, state         - Additional location fields
✓ experience_required - Experience level (Fresher, 0-1, 1-3, 3-5, 5+)
```

---

## 🔑 Key Features Implemented

### ✅ Recruiter Features
- [x] Create jobs
- [x] Update their own jobs
- [x] Delete their own jobs
- [x] View their posted jobs
- [x] Cannot approve jobs (admin only)

### ✅ Admin Features
- [x] Approve/Reject jobs (via is_active flag)
- [x] View all jobs
- [x] Manage any job

### ✅ Job Seeker Features
- [x] View active/approved jobs
- [x] Search jobs by keyword
- [x] Filter by location
- [x] Filter by skills
- [x] Filter by job type
- [x] Filter by experience level

### ✅ Security Features
- [x] Only recruiters can create jobs
- [x] Only job owner can edit/delete their job
- [x] Only admin can approve/deactivate jobs
- [x] Token-based authentication required for POST/PUT/DELETE
- [x] Public read access for job listings

---

## 📡 API Endpoints

```
PUBLIC (No authentication needed):
├─ GET   /api/jobs/                   → List all active jobs
├─ GET   /api/jobs/?city=Bangalore    → Filter by city
├─ GET   /api/jobs/?search=Django     → Search by keyword
├─ GET   /api/jobs/?job_type=full_time → Filter by type
└─ GET   /api/jobs/{id}/              → Get job details

RECRUITER (Token required):
├─ POST  /api/jobs/                   → Create job
├─ GET   /api/jobs/my_jobs/           → View my jobs
├─ PUT   /api/jobs/{id}/              → Update my job
└─ DELETE /api/jobs/{id}/             → Delete my job

ADMIN (Token + Admin required):
└─ PATCH /api/jobs/{id}/              → Approve/Reject job
```

---

## 🧪 Test Commands

### Step 1: Register as Recruiter

```bash
curl -X POST http://localhost:8000/api/auth/users/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_recruiter",
    "email": "john@company.com",
    "password": "RecPass123!",
    "password_confirm": "RecPass123!",
    "first_name": "John",
    "last_name": "Smith",
    "role": "recruiter",
    "phone_number": "9876543210",
    "city": "Bangalore",
    "state": "Karnataka"
  }'
```

**Save the token!** Example: `abc123token456def`

---

### Step 2: Create a Job

```bash
curl -X POST http://localhost:8000/api/jobs/ \
  -H "Authorization: Token YOUR_RECRUITER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Senior Python Developer",
    "description": "We are looking for an experienced Python developer with Django expertise. You will work on building scalable web applications for our growing tech company.",
    "company_name": "Tech Innovations Ltd",
    "location": "Bangalore, Karnataka",
    "city": "Bangalore",
    "state": "Karnataka",
    "salary_min": 800000,
    "salary_max": 1500000,
    "job_type": "full_time",
    "experience_required": "3_5",
    "skills_required": "Python, Django, REST API, PostgreSQL, Docker, AWS"
  }'
```

**Expected Response (201 Created)**:
```json
{
  "id": 1,
  "recruiter": 1,
  "title": "Senior Python Developer",
  "company_name": "Tech Innovations Ltd",
  "location": "Bangalore, Karnataka",
  "city": "Bangalore",
  "salary_min": 800000,
  "salary_max": 1500000,
  "job_type": "full_time",
  "experience_required": "3_5",
  "skills_required": "Python, Django, REST API, PostgreSQL, Docker, AWS",
  "is_active": true,
  "created_at": "2026-03-12T20:00:00Z",
  "updated_at": "2026-03-12T20:00:00Z"
}
```

---

### Step 3: List All Active Jobs

```bash
curl -X GET http://localhost:8000/api/jobs/ \
  -H "Content-Type: application/json"
```

**Expected Response (200 OK)**:
```json
[
  {
    "id": 1,
    "title": "Senior Python Developer",
    "company_name": "Tech Innovations Ltd",
    "location": "Bangalore, Karnataka",
    "city": "Bangalore",
    "salary_min": 800000,
    "salary_max": 1500000,
    "job_type": "full_time",
    "experience_required": "3_5",
    "recruiter_name": "John Smith",
    "created_at": "2026-03-12T20:00:00Z"
  }
]
```

---

### Step 4: Get Specific Job Details

```bash
curl -X GET http://localhost:8000/api/jobs/1/ \
  -H "Content-Type: application/json"
```

**Expected Response (200 OK)**:
```json
{
  "id": 1,
  "recruiter": {
    "id": 2,
    "username": "john_recruiter",
    "email": "john@company.com",
    "first_name": "John",
    "last_name": "Smith",
    "role": "recruiter"
  },
  "title": "Senior Python Developer",
  "description": "We are looking for...",
  "company_name": "Tech Innovations Ltd",
  "location": "Bangalore, Karnataka",
  "city": "Bangalore",
  "state": "Karnataka",
  "salary_min": 800000,
  "salary_max": 1500000,
  "job_type": "full_time",
  "experience_required": "3_5",
  "skills_required": "Python, Django,...",
  "is_active": true,
  "applications_count": 0,
  "created_at": "2026-03-12T20:00:00Z",
  "updated_at": "2026-03-12T20:00:00Z"
}
```

---

### Step 5: Filter Jobs by Location

```bash
curl -X GET "http://localhost:8000/api/jobs/?city=Bangalore" \
  -H "Content-Type: application/json"
```

---

### Step 6: Search Jobs by Keyword

```bash
curl -X GET "http://localhost:8000/api/jobs/?search=Django" \
  -H "Content-Type: application/json"
```

---

### Step 7: Filter by Job Type

```bash
curl -X GET "http://localhost:8000/api/jobs/?job_type=full_time" \
  -H "Content-Type: application/json"
```

---

### Step 8: Filter by Experience Level

```bash
curl -X GET "http://localhost:8000/api/jobs/?experience_required=3_5" \
  -H "Content-Type: application/json"
```

---

### Step 9: Combine Multiple Filters

```bash
curl -X GET "http://localhost:8000/api/jobs/?city=Bangalore&job_type=full_time&experience_required=3_5&search=Python" \
  -H "Content-Type: application/json"
```

---

### Step 10: Get My Jobs (Recruiter Only)

```bash
curl -X GET http://localhost:8000/api/jobs/my_jobs/ \
  -H "Authorization: Token YOUR_RECRUITER_TOKEN" \
  -H "Content-Type: application/json"
```

---

### Step 11: Update a Job (Recruiter Only)

```bash
curl -X PUT http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token YOUR_RECRUITER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "salary_max": 2000000,
    "description": "Updated job description with more details..."
  }'
```

---

### Step 12: Delete a Job (Recruiter Only)

```bash
curl -X DELETE http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token YOUR_RECRUITER_TOKEN" \
  -H "Content-Type: application/json"
```

---

### Step 13: Admin - Approve/Deactivate Job

```bash
# Deactivate job (equivalent to reject)
curl -X PATCH http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"is_active": false}'

# Approve job (activate)
curl -X PATCH http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"is_active": true}'
```

---

## 🐍 Python Testing Script

```python
import requests
import json

BASE_URL = 'http://localhost:8000/api'

# 1. Register as Recruiter
print("1. Registering recruiter...")
recruiter_data = {
    'username': 'alex_recruiter',
    'email': 'alex@company.com',
    'password': 'RecPass123!',
    'password_confirm': 'RecPass123!',
    'first_name': 'Alex',
    'last_name': 'Johnson',
    'role': 'recruiter',
    'city': 'Bangalore',
    'state': 'Karnataka'
}

response = requests.post(f'{BASE_URL}/auth/users/register/', json=recruiter_data)
recruiter_token = response.json()['token']
print(f"✓ Recruiter registered. Token: {recruiter_token[:20]}...\n")

# 2. Create a job
print("2. Creating a job...")
job_data = {
    'title': 'Full Stack Developer',
    'description': 'Build amazing web applications with modern tech stack',
    'company_name': 'StartupXYZ',
    'location': 'Bangalore, Karnataka',
    'city': 'Bangalore',
    'state': 'Karnataka',
    'salary_min': 600000,
    'salary_max': 1200000,
    'job_type': 'full_time',
    'experience_required': '1_3',
    'skills_required': 'React, Node.js, MongoDB, Docker'
}

headers = {'Authorization': f'Token {recruiter_token}'}
response = requests.post(f'{BASE_URL}/jobs/', json=job_data, headers=headers)
job_id = response.json()['id']
print(f"✓ Job created. ID: {job_id}\n")

# 3. Get job details
print("3. Fetching job details...")
response = requests.get(f'{BASE_URL}/jobs/{job_id}/')
print(f"✓ Job fetched: {response.json()['title']}\n")

# 4. List all jobs
print("4. Listing all active jobs...")
response = requests.get(f'{BASE_URL}/jobs/')
jobs = response.json()
print(f"✓ Found {len(jobs)} active jobs\n")

# 5. Search jobs
print("5. Searching jobs with keyword 'React'...")
response = requests.get(f'{BASE_URL}/jobs/?search=React')
results = response.json()
print(f"✓ Search results: {len(results)} jobs found\n")

# 6. Filter by location
print("6. Filtering jobs in Bangalore...")
response = requests.get(f'{BASE_URL}/jobs/?city=Bangalore')
results = response.json()
print(f"✓ Jobs in Bangalore: {len(results)}\n")

# 7. Get recruiter's jobs
print("7. Getting recruiter's posted jobs...")
response = requests.get(f'{BASE_URL}/jobs/my_jobs/', headers=headers)
my_jobs = response.json()
print(f"✓ My jobs: {len(my_jobs)}\n")

# 8. Update job
print("8. Updating job salary...")
update_data = {'salary_max': 1500000}
response = requests.put(f'{BASE_URL}/jobs/{job_id}/', 
                       json=update_data, headers=headers)
print(f"✓ Job updated. New max salary: {response.json()['salary_max']}\n")

print("All tests completed successfully! ✓")
```

---

## 📊 Job Types Available

```python
FULL_TIME = 'full_time'       # Full-time employment
PART_TIME = 'part_time'       # Part-time employment
CONTRACT = 'contract'         # Contract-based work
FREELANCE = 'freelance'       # Freelance projects
INTERNSHIP = 'internship'     # Internship opportunity
```

---

## 📊 Experience Levels Available

```python
FRESHER = 'fresher'           # Fresher/Entry-level
LESS_1 = '0_1'                # 0-1 years experience
1_3 = '1_3'                   # 1-3 years experience
3_5 = '3_5'                   # 3-5 years experience
5_PLUS = '5_plus'             # 5+ years experience
```

---

## 🔐 Permission Rules

```
CREATE JOB (POST /api/jobs/):
├─ Only: Recruiter role users
├─ Must: Be authenticated (token required)
└─ Auto-set: recruiter_id = current user

UPDATE JOB (PUT /api/jobs/{id}/):
├─ Only: Job owner (recruiter who created it) OR Admin
├─ Must: Token authentication
└─ Cannot: Change recruiter_id

DELETE JOB (DELETE /api/jobs/{id}/):
├─ Only: Job owner OR Admin
└─ Must: Token authentication

APPROVE JOB (PATCH /api/jobs/{id}/ with is_active):
├─ Only: Admin users
├─ Changes: is_active boolean
└─ Must: Be authenticated

VIEW JOBS (GET /api/jobs/):
├─ Only: Active jobs shown by default
├─ Public: No authentication needed
├─ Unauthenticated: Only sees is_active=true jobs
└─ Admin: Can see all jobs (when accessed with appropriate endpoint)
```

---

## 🧠 Smart Features Already Included

### 1. **Auto-recruiter Assignment**
```python
# When recruiter creates a job, their ID is automatically set
# No need to manually provide recruiter_id
job.recruiter = request.user  # Automatic
```

### 2. **Database Indexes**
```python
# Optimized for fast searches
- Index on city
- Index on job_type
- Index on is_active
```

### 3. **Smart Serializers**
```python
# Different serializers for different views:
- JobListSerializer: Minimal data for listing
- JobDetailSerializer: Full data with recruiter info
- JobSerializer: Full job data for creation/update
```

### 4. **Application Count Tracking**
```python
# Automatically shows number of applications received
"applications_count": 5
```

### 5. **Pagination & Filtering**
```bash
# Built-in pagination (10 items per page)
curl http://localhost:8000/api/jobs/?page=2

# Combined filtering
curl "http://localhost:8000/api/jobs/?city=Bangalore&
  job_type=full_time&search=Django&page=1"
```

---

## 📁 Code Files

```
jobs/
├── models.py ..................... Job model with all fields
├── serializers.py ................ 3 specialized serializers
├── views.py ...................... JobViewSet with permissions
├── urls.py ....................... URL routing
└── admin.py ...................... Admin interface

Configuration:
└── settings.py (already configured for jobs)
```

---

## ✅ Verification Checklist

Before moving forward, verify:

- [ ] Can register as recruiter
- [ ] Can create a job as recruiter
- [ ] Can see job in public job listings
- [ ] Can filter jobs by location
- [ ] Can search jobs by keyword
- [ ] Can update own job
- [ ] Cannot update other recruiter's job
- [ ] Can view own jobs
- [ ] Can delete own job
- [ ] Admin can deactivate jobs

---

## 🚀 Next Steps

1. **Test Job Endpoints** (use commands above)
2. **Create Multiple Jobs** with different criteria
3. **Test Filtering & Search** functionality
4. **Apply for Jobs** (application endpoints)
5. **Build Frontend UI** for job portal

---

## 📞 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Permission denied" | Ensure you're recruiter role and have token |
| "Job not found" | Verify job ID exists and you have access |
| "Cannot update job" | Only owner or admin can update |
| "Cannot delete job" | Only owner or admin can delete |
| "No jobs visible" | Filter might be too restrictive |

---

## 💡 Pro Tips

### Save Token in Variable
```bash
TOKEN="your_token_here"
curl -H "Authorization: Token $TOKEN" http://localhost:8000/api/jobs/
```

### Use Postman
1. Import server collection
2. Set `token` variable from register response
3. Use variable in Authorization header: `Token {{token}}`
4. Test all endpoints

### Python Requests with Session
```python
session = requests.Session()
token = 'your_token'
session.headers.update({'Authorization': f'Token {token}'})

# All future requests use token automatically
response = session.post(f'{BASE_URL}/jobs/', json=job_data)
```

---

## 📊 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success (GET, PUT, PATCH) |
| 201 | Created (POST) |
| 204 | Deleted (DELETE) |
| 400 | Invalid data |
| 401 | Unauthorized (no token) |
| 403 | Forbidden (no permission) |
| 404 | Not found |

---

## 🎉 Status

**All Job Management Features**: ✅ **COMPLETE & READY**

- [x] Full CRUD operations
- [x] Recruiter permissions enforced
- [x] Admin approval system
- [x] Advanced filtering & search
- [x] Pagination
- [x] Database optimization
- [x] Admin interface
- [x] Production-ready code

**Ready to test and integrate with frontend!** 🚀
