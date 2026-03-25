# 🎨 React Frontend - Quick Navigation

## 📚 Documentation

Start with these files based on your needs:

### For Quick Setup (5 min)
1. Read this file
2. Run: `cd frontend && npm install`
3. Run: `npm start`
4. Open: http://localhost:3000

### For Complete Understanding (30 min)
1. **README.md** - Full project documentation
2. **SETUP_GUIDE.md** - Development setup & architecture
3. **FILE_STRUCTURE.md** - Complete file organization
4. **FRONTEND_DELIVERY.md** - Feature summary

### For Specific Tasks

**Want to add a new page?**
→ Copy `pages/Login.js` structure

**Want to add a new component?**
→ Copy `components/Navbar.js` structure

**Want to call an API?**
→ Look at `services/jobsService.js` example

**Want to manage state?**
→ Look at `redux/slices/authSlice.js` example

**Want to style a page?**
→ Look at `styles/auth.css` for examples

---

## 🚀 Getting Started (3 Steps)

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```
Takes 2-3 minutes depending on internet speed.

### Step 2: Configure API
Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_API_TIMEOUT=10000
```

### Step 3: Start Development
```bash
npm start
```

✅ Done! App opens at http://localhost:3000

---

## 📁 What You Get

### 4 Pages
- **Login** - User authentication
- **Register** - Create new account
- **Job List** - Browse and filter jobs
- **Job Details** - View job + apply

### 3 Components
- **Navbar** - Navigation (header)
- **JobCard** - Reusable job card
- **Footer** - Footer (footer)

### State Management
- Redux store with auth & jobs
- Full Redux DevTools support

### API Integration
- Axios HTTP client
- Token-based authentication
- Error handling
- Request/response interceptors

### Modern UI
- Responsive design (mobile-first)
- 8 CSS files with clean styling
- Smooth animations
- Professional color scheme

---

## 🎯 Project Stats

- **Total Files**: 36
- **JavaScript Files**: 16
- **CSS Files**: 8
- **Configuration Files**: 4
- **Documentation Files**: 4
- **Public Files**: 1
- **Total Size**: ~135 KB (uncompressed)

---

## 🔗 Quick Links

### File Locations

**📄 Pages:**
- `src/pages/Login.js`
- `src/pages/Register.js`
- `src/pages/JobsList.js`
- `src/pages/JobDetails.js`

**🎨 Components:**
- `src/components/Navbar.js`
- `src/components/JobCard.js`
- `src/components/Footer.js`

**🔄 State Management:**
- `src/redux/store.js`
- `src/redux/slices/authSlice.js`
- `src/redux/slices/jobsSlice.js`

**🌐 API Services:**
- `src/services/api.js`
- `src/services/authService.js`
- `src/services/jobsService.js`

**🎨 Styles:**
- `src/styles/index.css` (global)
- `src/styles/auth.css` (login/register)
- `src/styles/jobslist.css` (job list)
- `src/styles/jobdetails.css` (job details)

**⚙️ Configuration:**
- `.env` (API URL)
- `package.json` (dependencies)
- `src/config/config.js` (endpoints)

**📖 Documentation:**
- `README.md` (full docs)
- `SETUP_GUIDE.md` (setup)
- `FILE_STRUCTURE.md` (file org)
- `FRONTEND_DELIVERY.md` (summary)

---

## 💡 Common Tasks

### Task: Test the App
```bash
npm start
# Login with test credentials from backend
# Browse jobs
# Click on job to see details
```

### Task: Add a New Page
1. Create file in `src/pages/`
2. Copy structure from `src/pages/Login.js`
3. Add route in `src/App.js`
4. Import and use components

### Task: Create a Component
1. Create file in `src/components/`
2. Copy structure from `src/components/Navbar.js`
3. Export the component
4. Import in pages that need it

### Task: Call an API
1. Look at `src/services/jobsService.js`
2. Add new function using `apiClient`
3. Dispatch Redux action from page
4. Component re-renders with data

### Task: Style a Component
1. Create CSS file in `src/styles/`
2. Copy structure from `src/styles/navbar.css`
3. Import in component: `import '../styles/file.css'`
4. Use class names: `<div className="class-name">`

### Task: Manage State
1. Look at `src/redux/slices/authSlice.js`
2. Add new slice or actions
3. Import in page: `import { action } from '../redux/slices/file'`
4. Dispatch: `dispatch(action(data))`
5. Select: `const data = useSelector(state => state.slice.value)`

---

## 🏃 Running Commands

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server (port 3000)
npm start

# Build for production
npm build

# Run tests (if configured)
npm test

# Clear npm cache
npm cache clean --force

# Update dependencies
npm update
```

---

## 🌐 API Connection

### Ensure Backend is Running
```bash
cd backend/indian_job_portal
python manage.py runserver
# Should show: Starting development server at http://127.0.0.1:8000/
```

### Update Frontend .env
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_API_TIMEOUT=10000
```

### Enable CORS on Backend
In `backend/indian_job_portal/settings.py`:
```python
INSTALLED_APPS = [
    'corsheaders',
    # ... other apps
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    # ... other middleware
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
```

---

## 🐛 Debugging Tips

### Check Redux State
1. Open DevTools → Redux tab
2. See all actions & state changes
3. Use time-travel debugging

### Check API Calls
1. Open DevTools → Network tab
2. Look for API requests
3. Check request/response data

### Check Console
1. Open DevTools → Console tab
2. Look for JavaScript errors
3. Use `console.log()` for debugging

### Check Local Storage
1. Open DevTools → Application tab
2. Look for stored token
3. Check user data

---

## ⚠️ Troubleshooting

### Port 3000 Already in Use
```bash
# Find process on port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm start
```

### CORS Errors
- Ensure Django CORS is configured
- Check API URL in .env
- Verify backend is running

### Module Not Found
```bash
rm -rf node_modules
npm cache clean --force
npm install
```

### Page Not Loading
- Check browser console (F12)
- Verify API URL in .env
- Ensure backend is running
- Check Firefox/Chrome DevTools

---

## 📊 Technology Stack

**Frontend Framework**
- React 18.2.0

**State Management**
- Redux 4.2.0
- Redux Toolkit 1.9.2

**Routing**
- React Router DOM 6.8.0

**HTTP Client**
- Axios 1.3.2

**Styles**
- Vanilla CSS (8 files)

**Build Tool**
- React Scripts 5.0.1

---

## 🎓 Learning Path

### Beginner (Understand Structure)
1. Read README.md
2. Run `npm start`
3. Test Login page
4. Check Components folder

### Intermediate (Modify Code)
1. Read SETUP_GUIDE.md
2. Add styling to a component
3. Modify form validation
4. Add new API call

### Advanced (Add Features)
1. Create new page
2. Add Redux slice
3. Create API service
4. Integrate with UI

---

## 🎨 Design System

### Colors
```
Primary Blue: #3498db
Success Green: #27ae60
Danger Red: #e74c3c
Dark Navy: #2c3e50
Light Gray: #ecf0f1
```

### Typography
- Headers: Bold, 20px-36px
- Body: Regular, 14px-16px
- Font: System fonts (Segoe UI, Roboto)

### Spacing
- Cards: 20px padding
- Margins: 20px-30px
- Gaps: 10px-20px

### Responsive
- Mobile: <480px
- Tablet: 480px-768px
- Desktop: 768px+

---

## 📱 Browser Support

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
⚠️ IE 11+ (with polyfills)

---

## 🔒 Security Features

✅ Token-based authentication
✅ Secure token storage
✅ Auto token injection
✅ 401 error handling
✅ Input validation
✅ CORS protection

---

## 📈 Performance

- Bundle size: ~135 KB
- Pagination implemented
- CSS optimized
- No unnecessary re-renders
- Production build available

---

## 🚀 Deployment Options

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm build
# Drag build/ to Netlify
```

### AWS S3 + CloudFront
```bash
npm build
# Upload build/ to S3
```

### Traditional Host
```bash
npm build
# FTP build/ to server
```

---

## ✅ Pre-Launch Checklist

- [ ] `npm install` successful
- [ ] `.env` configured with API URL
- [ ] Backend running at http://localhost:8000
- [ ] `npm start` works
- [ ] Login/Register pages work
- [ ] Job listing loads
- [ ] Can click job for details
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Ready to build with `npm build`

---

## 📞 Support Resources

### In Project
- README.md - Complete documentation
- SETUP_GUIDE.md - Development setup
- FILE_STRUCTURE.md - File organization

### External
- [React Docs](https://react.dev/)
- [Redux Docs](https://redux.js.org/)
- [React Router](https://reactrouter.com/)
- [Axios Docs](https://axios-http.com/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## 🎯 Next Steps

1. ✅ Read this Quick Navigation guide ← You are here
2. ⬜ Run `npm install` in frontend folder
3. ⬜ Update `.env` with backend API URL
4. ⬜ Run `npm start`
5. ⬜ Test Login/Register pages
6. ⬜ Test Job List page
7. ⬜ Test Job Details page
8. ⬜ Read README.md for advanced features

---

## 🎉 You're Ready!

Your React frontend is complete and ready to use.

**Next:** Open terminal and run:
```bash
cd frontend
npm install
npm start
```

Then open browser at: `http://localhost:3000`

---

**Everything you need is here!** 🚀

Made with ❤️ for your Job Portal project.
