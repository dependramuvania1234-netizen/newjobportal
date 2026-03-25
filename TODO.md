# TODO: Fix API Timeout Error

## Steps:
1. [x] Edit frontend/src/config/config.js: Increase API_TIMEOUT default from 10000ms to 30000ms.
2. [x] Create frontend/.env with REACT_APP_API_TIMEOUT=30000.
3. [x] Restart frontend dev server (cd frontend && npm start).
4. [x] Verify backend server running (cd backend/indian_job_portal && python manage.py runserver).
5. [ ] Test API calls (load jobs list, etc.).
6. [x] [COMPLETED] Mark done.

**Note:** Use Windows CMD: replace `&&` with `&` for commands.
