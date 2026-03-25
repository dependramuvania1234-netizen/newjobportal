# ⚡ Job Application API - Quick Reference

Copy-paste commands to test the Application API.

---

## 🔑 Step 1: Get Token (Job Seeker)

```bash
curl -X POST http://localhost:8000/api/auth/users/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testseeker",
    "email": "seeker@test.com",
    "password": "SeekerTest123!",
    "password_confirm": "SeekerTest123!",
    "first_name": "Test",
    "last_name": "Seeker",
    "role": "job_seeker",
    "city": "Bangalore",
    "state": "Karnataka"
  }'
```

**Save the token!**
```bash
TOKEN="your_token_here"
```

---

## 📝 Step 2: Apply for Job

```bash
curl -X POST http://localhost:8000/api/applications/ \
  -H "Authorization: Token $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "job_id": 1,
    "cover_letter": "I am very interested in this Senior Developer position. I have 5+ years of experience with Django and Python."
  }'
```

**With resume file:**
```bash
curl -X POST http://localhost:8000/api/applications/ \
  -H "Authorization: Token $TOKEN" \
  -F "job_id=1" \
  -F "cover_letter=I am interested in this role" \
  -F "resume=@/path/to/resume.pdf"
```

---

## 📋 Step 3: View My Applications

```bash
curl http://localhost:8000/api/applications/my_applications/ \
  -H "Authorization: Token $TOKEN"
```

---

## 📖 Step 4: Get Application Details

```bash
curl http://localhost:8000/api/applications/1/ \
  -H "Authorization: Token $TOKEN"
```

---

## 👥 Step 5: Recruiter - View Job Applicants

```bash
curl "http://localhost:8000/api/applications/job/?job_id=1" \
  -H "Authorization: Token RECRUITER_TOKEN"
```

---

## ✅ Step 6: Recruiter - Shortlist Applicant

```bash
curl -X POST http://localhost:8000/api/applications/1/shortlist/ \
  -H "Authorization: Token RECRUITER_TOKEN"
```

---

## ❌ Step 7: Recruiter - Reject Applicant

```bash
curl -X POST http://localhost:8000/api/applications/1/reject/ \
  -H "Authorization: Token RECRUITER_TOKEN"
```

---

## 🔄 Step 8: Recruiter - Update Status

```bash
curl -X PATCH http://localhost:8000/api/applications/1/update_status/ \
  -H "Authorization: Token RECRUITER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "interview"}'
```

---

## 📥 Step 9: Recruiter - Download Resume

```bash
curl http://localhost:8000/api/applications/1/download_resume/ \
  -H "Authorization: Token RECRUITER_TOKEN" \
  -o applicant_resume.pdf
```

---

## Status Values

```
applied      - Initial application
reviewing    - Under review by recruiter
shortlisted  - Passed initial screening
interview    - Interview scheduled
accepted     - Offer accepted
rejected     - Application rejected
```

---

## All Endpoints

### For Job Seekers
```
POST   /api/applications/                    - Apply for job
GET    /api/applications/my_applications/   - View my applications
GET    /api/applications/{id}/               - Get application details
```

### For Recruiters
```
GET    /api/applications/job/?job_id={id}   - View job applicants
GET    /api/applications/{id}/               - Get application details
PATCH  /api/applications/{id}/update_status/ - Update status
POST   /api/applications/{id}/shortlist/     - Shortlist applicant
POST   /api/applications/{id}/reject/        - Reject applicant
GET    /api/applications/{id}/download_resume/ - Download resume
```

---

## 🧪 Quick Test Scenario

```bash
# 1. Register and get token
TOKEN=$(curl -s -X POST http://localhost:8000/api/auth/users/register/ \
  -H "Content-Type: application/json" \
  -d '{"username":"tester","email":"test@test.com","password":"Test123!","password_confirm":"Test123!","role":"job_seeker","first_name":"Test","last_name":"User","city":"Bangalore","state":"Karnataka"}' \
  | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# 2. Apply for job 1
curl -X POST http://localhost:8000/api/applications/ \
  -H "Authorization: Token $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"job_id":1,"cover_letter":"I am interested in this role"}'

# 3. View my applications
curl http://localhost:8000/api/applications/my_applications/ \
  -H "Authorization: Token $TOKEN"
```

---

## Permission Rules

| Operation | Can Do |
|-----------|--------|
| Apply for job | ✓ Job seeker only |
| View own applications | ✓ Any authenticated user |
| View job applicants | ✓ Recruiter who posted job |
| Update application status | ✓ Recruiter who posted job |
| Download resume | ✓ Recruiter who posted job |

---

✅ **Ready to test!**
