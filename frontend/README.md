# React Frontend for Indian Job Portal

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js         # Navigation bar component
│   │   ├── JobCard.js        # Job card component
│   │   └── Footer.js         # Footer component
│   ├── pages/
│   │   ├── Login.js          # Login page
│   │   ├── Register.js       # Registration page
│   │   ├── JobsList.js       # Jobs listing page
│   │   └── JobDetails.js     # Job details page
│   ├── redux/
│   │   ├── store.js          # Redux store configuration
│   │   └── slices/
│   │       ├── authSlice.js  # Auth state management
│   │       └── jobsSlice.js  # Jobs state management
│   ├── services/
│   │   ├── api.js            # Axios API client
│   │   ├── authService.js    # Authentication service
│   │   └── jobsService.js    # Jobs service
│   ├── config/
│   │   └── config.js         # Configuration constants
│   ├── styles/
│   │   ├── index.css         # Global styles
│   │   ├── navbar.css        # Navbar styles
│   │   ├── jobcard.css       # JobCard styles
│   │   ├── footer.css        # Footer styles
│   │   ├── auth.css          # Auth pages styles
│   │   ├── jobslist.css      # JobsList page styles
│   │   └── jobdetails.css    # JobDetails page styles
│   ├── utils/                # Utility functions
│   ├── App.js                # Main App component
│   ├── App.css               # App styles
│   └── index.js              # React entry point
├── .env                      # Environment variables
├── .gitignore                # Git ignore file
├── package.json              # Dependencies
└── README.md                 # Documentation
```

## Technology Stack

- **React** 18.2.0 - UI library
- **Redux** 4.2.0 - State management
- **Redux Toolkit** 1.9.2 - Redux utilities
- **React Router DOM** 6.8.0 - Routing
- **Axios** 1.3.2 - HTTP client
- **jQuery** 3.6.3 - DOM utilities

## Installation & Setup

### Prerequisites
- Node.js 14+ and npm
- React 18.2.0

### Steps to Install

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file and configure API URL:
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_API_TIMEOUT=10000
```

4. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject configuration (irreversible)
npm eject
```

## Features Implemented

### ✅ Authentication
- User login with credentials
- User registration with role selection
- Token-based authentication
- Protected routes
- Persistent session (localStorage)
- Auto logout on 401

### ✅ Job Listing
- Browse all jobs with pagination
- Filter jobs by:
  - Search (title, company)
  - Job type (Full-time, Part-time, etc.)
  - Location
  - Minimum salary
- Sort results
- Responsive grid layout

### ✅ Job Details
- View complete job information
- Job description, requirements, skills
- Benefits and company info
- Apply button (for logged-in users)
- Share job functionality
- View statistics (applications, views)

### ✅ User Experience
- Modern, responsive design
- Dark navbar with user info
- Gradient effects
- Smooth animations
- Mobile-first approach
- Error handling
- Loading states

### ✅ Components
- **Navbar**: Navigation with login/logout
- **JobCard**: Reusable job card component
- **Footer**: Social links and information

### ✅ State Management
- Redux store with two slices:
  - `authSlice`: Manages authentication state
  - `jobsSlice`: Manages jobs data

### ✅ API Integration
- Axios HTTP client with interceptors
- Token auto-injection in headers
- Error handling with 401 response
- Timeout configuration
- Service layer pattern

## Folder Structure Details

### `/components`
Reusable UI components:
- `Navbar.js` - Navigation bar with auth state
- `JobCard.js` - Card component for displaying jobs
- `Footer.js` - Footer with links and social media

### `/pages`
Page components (full screens):
- `Login.js` - Login authentication page
- `Register.js` - User registration page
- `JobsList.js` - Jobs listing with filters
- `JobDetails.js` - Detailed job view

### `/redux`
State management:
- `store.js` - Redux store configuration
- `slices/authSlice.js` - Auth state (login, register, logout)
- `slices/jobsSlice.js` - Jobs state (list, details)

### `/services`
API communication:
- `api.js` - Axios configured instance with interceptors
- `authService.js` - Authentication API calls
- `jobsService.js` - Jobs API calls

### `/config`
Configuration files:
- `config.js` - API endpoints and constants

### `/styles`
CSS stylesheets:
- `index.css` - Global styles
- `navbar.css` - Navigation styles
- `jobcard.css` - JobCard styles
- `footer.css` - Footer styles
- `auth.css` - Login/Register styles
- `jobslist.css` - Jobs list page styles
- `jobdetails.css` - Job details page styles

### `/utils`
Optional utilities:
- Helper functions (if needed)

## API Endpoints Used

### Authentication
- `POST /api/auth/users/login/` - Login
- `POST /api/auth/users/register/` - Register
- `POST /api/auth/users/logout/` - Logout
- `GET /api/auth/users/profile/` - Get profile

### Jobs
- `GET /api/jobs/` - List jobs (with pagination)
- `GET /api/jobs/{id}/` - Get job details
- `GET /api/jobs/search/` - Search jobs
- `GET /api/jobs/filter/` - Filter jobs

### Applications
- `GET /api/applications/` - List applications
- `GET /api/applications/my_applications/` - My applications
- `POST /api/applications/` - Apply for job
- `PATCH /api/applications/{id}/update_status/` - Update status

## Styling Details

### Color Scheme
- Primary: #3498db (Blue)
- Success: #27ae60 (Green)
- Danger: #e74c3c (Red)
- Dark: #2c3e50 (Navy)
- Light: #ecf0f1 (Light Gray)

### Typography
- Font Family: System fonts (Segoe UI, Roboto, etc.)
- Heading: 24px - 36px, Font Weight 600-700
- Body: 14px - 16px, Font Weight 400

### Responsive Breakpoints
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: 480px - 767px
- Small Mobile: <480px

## Redux Store Structure

```javascript
{
  auth: {
    user: { id, username, email, first_name, last_name, role },
    token: "token_string",
    isLoading: false,
    error: null,
    isLoggedIn: false
  },
  jobs: {
    jobs: [],
    selectedJob: null,
    isLoading: false,
    error: null,
    pagination: {
      current_page: 1,
      total_pages: 1,
      total_jobs: 0,
      page_size: 10
    }
  }
}
```

## Important Implementation Notes

1. **Token Storage**: JWT token stored in localStorage for persistence
2. **API Interceptors**: Automatically adds token to requests
3. **Error Handling**: 401 errors redirect to login
4. **Component Reusability**: JobCard used in both list and details pages
5. **Responsive Design**: Mobile-first CSS with media queries
6. **Loading States**: Show loading message while fetching
7. **Form Validation**: Client-side validation before submit
8. **User Session**: User info stored in Redux and localStorage

## Deployment Checklist

- [ ] Update REACT_APP_API_URL for production
- [ ] Set REACT_APP_API_TIMEOUT appropriately
- [ ] Run `npm build` for production bundle
- [ ] Deploy build/ folder to hosting
- [ ] Configure CORS on backend
- [ ] Set up HTTPS for production
- [ ] Configure environment-specific configs

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- IE 11+ (with polyfills)

## Next Steps

1. **Implement Applications**
   - Connect apply button to API
   - List user applications
   - Show application status

2. **Add More Features**
   - Job bookmarking/favorites
   - Advanced filtering
   - User profile management
   - Company profiles

3. **Performance**
   - Implement code splitting
   - Add caching strategy
   - Image optimization
   - Lazy loading

4. **Testing**
   - Unit tests with Jest
   - Integration tests
   - E2E tests with Cypress
   - API mocking with MSW

## Troubleshooting

### CORS Issues
Make sure Django backend has CORS enabled:
```python
INSTALLED_APPS = [
    'corsheaders',
    ...
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    ...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

## Support & Documentation

- [React Documentation](https://react.dev)
- [Redux Documentation](https://redux.js.org)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)

---

**Frontend is ready for development!** 🚀

Connect with the Django backend at `http://localhost:8000/api`
