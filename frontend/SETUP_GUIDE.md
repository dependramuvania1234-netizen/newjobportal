# React Frontend Setup Guide

## Quick Start (5 minutes)

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure API URL
Edit `.env`:
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_API_TIMEOUT=10000
```

### 3. Start Development Server
```bash
npm start
```

Open browser at `http://localhost:3000`

---

## File Organization

### Entry Point
- `public/index.html` - HTML entry point
- `src/index.js` - React entry point
- `src/App.js` - Main App component

### Pages (Full Screen Components)
- `pages/Login.js` - Login page
- `pages/Register.js` - Registration page
- `pages/JobsList.js` - Jobs listing
- `pages/JobDetails.js` - Job detail view

### Components (Reusable)
- `components/Navbar.js` - Navigation bar
- `components/JobCard.js` - Job card
- `components/Footer.js` - Footer

### State Management
- `redux/store.js` - Redux store
- `redux/slices/authSlice.js` - Auth state
- `redux/slices/jobsSlice.js` - Jobs state

### API Layer
- `services/api.js` - Axios instance
- `services/authService.js` - Auth API
- `services/jobsService.js` - Jobs API

### Configuration
- `config/config.js` - Constants
- `.env` - Environment variables

### Styling
- `styles/index.css` - Global styles
- `styles/navbar.css` - Navbar
- `styles/jobcard.css` - Job card
- `styles/footer.css` - Footer
- `styles/auth.css` - Auth pages
- `styles/jobslist.css` - Jobs list
- `styles/jobdetails.css` - Job details
- `App.css` - App styles

---

## Component Communication Flow

```
App (Main)
├── Redux Store (auth, jobs)
├── Navbar
│   ├── Display user if logged in
│   ├── Show logout button
│   └── Navigation links
├── Routes
│   ├── /login → Login Page
│   ├── /register → Register Page
│   ├── / → JobsList Page
│   │   └── JobCard (for each job)
│   └── /job/:jobId → JobDetails Page
└── Footer
    └── Links and social media
```

---

## State Management Flow

### Authentication State
```javascript
authSlice:
- user: Current logged-in user
- token: JWT token
- isLoading: Loading indicator
- error: Error message
- isLoggedIn: Boolean flag

Actions:
- loginStart/Success/Failure
- registerStart/Success/Failure
- logout
- clearError
```

### Jobs State
```javascript
jobsSlice:
- jobs: Array of jobs
- selectedJob: Currently viewing job
- isLoading: Loading indicator
- error: Error message
- pagination: Pagination info

Actions:
- fetchJobsStart/Success/Failure
- fetchJobStart/Success/Failure
- clearSelectedJob
- clearError
```

---

## API Integration

### How it Works

1. **Service Layer** (services/)
   - `authService.js`: Login, Register
   - `jobsService.js`: Fetch jobs, filters
   - Call API through `apiClient`

2. **API Client** (services/api.js)
   - Configured axios instance
   - Auto-adds token to headers
   - Handles 401 errors
   - Sets timeout

3. **Redux Actions** (redux/slices/)
   - Dispatch actions from pages
   - Update state after API call
   - Handle errors

4. **Pages** (pages/)
   - Dispatch Redux actions
   - Subscribe to Redux state
   - Render based on state

### Example Flow: Login

```
User fills form → Click Login →
→ Login.js dispatches loginStart() →
→ authService.login(username, password) →
→ api.js sends POST request →
→ Backend returns token →
→ authService stores token in localStorage →
→ Dispatch loginSuccess(token, user) →
→ Redux auth state updated →
→ Component re-renders →
→ Navigate to home
```

---

## Form Validation

### Client-Side Validation

By default implemented in:
- Login.js - username, password
- Register.js - all fields
- JobsList.js - search filters

### Validation Rules

**Login:**
- Username: Required, min 3 chars
- Password: Required

**Register:**
- First Name: Required
- Last Name: Required
- Username: Required, unique
- Email: Valid format, unique
- Password: Min 6 chars
- Password Confirm: Matches password
- City: Optional
- State: Optional
- Role: Required selection

---

## Styling Approach

### CSS Organization
- Global styles: `styles/index.css`
- Component styles: Separate CSS files
- Inline styles: Minimal usage
- BEM naming convention

### Responsive Design
- Mobile-first approach
- Media queries for larger screens
- Breakpoints:
  - Small: <480px
  - Medium: 480px-768px
  - Large: 768px-1024px
  - XL: 1024px+

### Color Variables
```
Primary: #3498db (Blue)
Success: #27ae60 (Green)
Danger: #e74c3c (Red)
Dark: #2c3e50 (Navy)
Light: #ecf0f1 (Light Gray)
Muted: #7f8c8d (Gray)
```

---

## Redux DevTools Integration

To use Redux DevTools:

1. Install extension in Chrome/Firefox

2. Redux Toolkit auto-detects it

3. Open DevTools → Redux tab

4. See all actions, state changes, time travel

---

## Error Handling

### API Errors
```javascript
try {
  const response = await authService.login(data);
  // Success
} catch (err) {
  // err.message or err from API
  dispatch(loginFailure(err.message));
}
```

### 401 Unauthorized
Auto-handled by `api.js`:
```javascript
// Clears token from localStorage
// Redirects to /login
```

### Network Errors
Show error message in UI:
```javascript
{error && <div className="error-message">{error}</div>}
```

---

## Performance Tips

1. **Code Splitting** (Future)
   - Lazy load pages with React.lazy()
   - Use Suspense boundaries

2. **Image Optimization**
   - Use WebP format
   - Lazy load images

3. **Bundle Size**
   - Check dependencies: `npm analyze`
   - Remove unused packages

4. **Caching**
   - Set cache headers on static assets
   - Implement Redux persist

5. **Lazy Loading**
   - Implement pagination (already done)
   - Infinite scroll (future)

---

## Debugging Tips

### Console Logging
```javascript
// Use Redux DevTools instead for state
console.log('API Response:', response);
console.log('Current User:', useSelector(state => state.auth.user));
```

### Network Inspection
1. Open DevTools → Network tab
2. Apply for a job (test)
3. See POST request to /api/applications/
4. Check response data

### Redux State Inspection
1. Open DevTools → Redux tab
2. See all state changes
3. Time travel debug
4. Dispatch actions manually

---

## Common Issues & Solutions

### Issue: Token not included in requests
**Solution:** Check if token is in localStorage
```javascript
console.log(localStorage.getItem('token'));
```

### Issue: CORS errors
**Solution:** Configure Django CORS
```python
CORS_ALLOWED_ORIGINS = ["http://localhost:3000"]
```

### Issue: API timeout
**Solution:** Increase timeout in .env
```env
REACT_APP_API_TIMEOUT=20000  # 20 seconds
```

### Issue: Submit form shows blank error
**Solution:** Check API response structure, update error message

### Issue: Page not found (404)
**Solution:** Check route spelling, verify page component exists

---

## Next Development Steps

### Phase 1: Applications (Immediate)
- [ ] Implement apply button functionality
- [ ] Connect to /api/applications/
- [ ] Show confirmation message
- [ ] List user applications
- [ ] Show application status

### Phase 2: Enhanced Features
- [ ] Job bookmarking
- [ ] Advanced filters (salary range)
- [ ] User profile editing
- [ ] Resume upload
- [ ] Application tracking

### Phase 3: Optimizations
- [ ] Code splitting
- [ ] Image optimization
- [ ] Caching strategy
- [ ] SEO optimization
- [ ] Analytics

### Phase 4: Testing
- [ ] Unit tests (Jest)
- [ ] Component tests (React Testing Library)
- [ ] Integration tests
- [ ] E2E tests (Cypress)

---

## Environment Configuration

### Development
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_API_TIMEOUT=10000
```

### Production
```env
REACT_APP_API_URL=https://yourdomain.com/api
REACT_APP_API_TIMEOUT=10000
```

### Staging
```env
REACT_APP_API_URL=https://staging-api.yourdomain.com/api
REACT_APP_API_TIMEOUT=10000
```

---

## Deployment Steps

### 1. Build
```bash
npm build
```

### 2. Deploy Build Folder
Upload `build/` to hosting service:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Heroku
- Traditional hosting (Apache, Nginx)

### 3. Configure Environment
Set production API URL in environment

### 4. Test in Production
- Login functionality
- Job listing
- Job details
- Apply (if integrated)

---

## Scripts Reference

```bash
# Start development server (port 3000)
npm start

# Create optimized production build
npm build

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Eject configuration (irreversible!)
npm eject

# Clear npm cache
npm cache clean --force

# Update dependencies
npm update
```

---

## Browser DevTools

### React Developer Tools
- Extension for Chrome/Firefox
- Inspect React components
- See props and state
- Highlight components

### Redux DevTools
- See all actions
- Track state changes
- Time travel debugging
- Dispatch actions manually

---

## Additional Resources

- [React Docs](https://react.dev/)
- [Redux Docs](https://redux.js.org/)
- [React Router](https://reactrouter.com/)
- [Axios Docs](https://axios-http.com/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## Version Information

- React: 18.2.0
- Redux: 4.2.0
- React Router: 6.8.0
- Axios: 1.3.2
- Node: 14+ (recommended 16+)
- npm: 6+ (recommended 8+)

---

## Support

For issues, questions, or contributions:
1. Check existing documentation
2. Review error messages carefully
3. Check browser console for errors
4. Inspect network requests
5. Review Redux state

Made with ❤️ for your Job Portal project.
