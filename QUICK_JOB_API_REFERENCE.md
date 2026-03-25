# 🚀 Quick Job API Testing Reference

Use these copy-paste commands to quickly test the Job Management API.

---

## ⚡ Step 1: Get Your Token (Replace Username/Password)

```bash
curl -X POST http://localhost:8000/api/auth/users/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "john_recruiter", "password": "RecPass123!"}'
```

**Save response token!** Example output:
```json
{
  "token": "abc123def456ghi789jkl012",
  "user": {"id": 1, "username": "john_recruiter", "role": "recruiter"}
}
```

Set in terminal:
```bash
TOKEN="abc123def456ghi789jkl012"
```

---

## 📝 Step 2: Create a Job (Replace TOKEN)

```bash
curl -X POST http://localhost:8000/api/jobs/ \
  -H "Authorization: Token $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Django Developer",
    "description": "Build scalable web apps with Django and DRF",
    "company_name": "TechCorp",
    "location": "Bangalore, Karnataka",
    "city": "Bangalore",
    "state": "Karnataka",
    "salary_min": 600000,
    "salary_max": 1200000,
    "job_type": "full_time",
    "experience_required": "1_3",
    "skills_required": "Django, Python, REST API, PostgreSQL"
  }'
```

---

## 📋 Step 3: List All Jobs

```bash
curl http://localhost:8000/api/jobs/
```

---

## 🔍 Step 4: Search Jobs

```bash
# Search by keyword
curl "http://localhost:8000/api/jobs/?search=Django"

# Filter by city
curl "http://localhost:8000/api/jobs/?city=Bangalore"

# Filter by job type
curl "http://localhost:8000/api/jobs/?job_type=full_time"

# Filter by experience
curl "http://localhost:8000/api/jobs/?experience_required=1_3"

# Combine multiple filters
curl "http://localhost:8000/api/jobs/?city=Bangalore&job_type=full_time&search=Python"
```

---

## 📖 Step 5: Get Job Details

```bash
curl http://localhost:8000/api/jobs/1/
```

---

## 👤 Step 6: Get Your Posted Jobs

```bash
curl http://localhost:8000/api/jobs/my_jobs/ \
  -H "Authorization: Token $TOKEN"
```

---

## ✏️ Step 7: Update a Job

```bash
curl -X PUT http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "salary_max": 1500000,
    "description": "Updated job description"
  }'
```

---

## 🗑️ Step 8: Delete a Job

```bash
curl -X DELETE http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token $TOKEN"
```

---

## ✅ Step 9: Admin - Approve Job

```bash
curl -X PATCH http://localhost:8000/api/jobs/1/ \
  -H "Authorization: Token $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"is_active": true}'
```

---

## Job Type Choices

```
full_time      - Full-time position
part_time      - Part-time position
contract       - Contract/Temporary
freelance      - Freelance project
internship     - Internship opportunity
```

---

## Experience Level Choices

```
fresher        - Entry-level
0_1            - 0-1 years
1_3            - 1-3 years
3_5            - 3-5 years
5_plus         - 5+ years
```

---

## All Endpoints

```
GET    /api/jobs/                          → List jobs
GET    /api/jobs/{id}/                     → Get job details
GET    /api/jobs/my_jobs/                  → Your jobs (token required)
GET    /api/jobs/?search=keyword           → Search
GET    /api/jobs/?city=Bangalore           → Filter by city
GET    /api/jobs/?job_type=full_time       → Filter by type
GET    /api/jobs/?experience_required=1_3  → Filter by experience

POST   /api/jobs/                          → Create job (token required)
PUT    /api/jobs/{id}/                     → Update job (token required)
DELETE /api/jobs/{id}/                     → Delete job (token required)
PATCH  /api/jobs/{id}/                     → Approve/Deactivate (admin token)
```

---

## Quick Test Scenario

```bash
# 1. Login
TOKEN=$(curl -s -X POST http://localhost:8000/api/auth/users/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "recruiter1", "password": "pass123"}' | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# 2. Create job
curl -X POST http://localhost:8000/api/jobs/ \
  -H "Authorization: Token $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"DevOps Engineer","description":"Cloud infrastructure expert","company_name":"Cloud Corp","location":"Bangalore, Karnataka","city":"Bangalore","state":"Karnataka","salary_min":900000,"salary_max":1800000,"job_type":"full_time","experience_required":"3_5","skills_required":"Kubernetes, Docker, AWS, Linux"}'

# 3. List jobs
curl http://localhost:8000/api/jobs/

# 4. Search
curl "http://localhost:8000/api/jobs/?search=DevOps"
```

---

## Using Postman Instead

1. **Set up Authorization**:
   - Type: Bearer Token
   - Token: (your token from login)

2. **Test Endpoints**:
   - POST `/api/jobs/` - Create
   - GET `/api/jobs/` - List
   - GET `/api/jobs/1/` - Details
   - PUT `/api/jobs/1/` - Update
   - DELETE `/api/jobs/1/` - Delete

3. **Use Query Params** (in Params tab):
   - `city` = Bangalore
   - `search` = Django
   - `job_type` = full_time

---

✅ **All features tested and ready!** 🎉
