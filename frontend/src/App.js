// Main App Component
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import JobsList from './pages/JobsList';
import JobDetails from './pages/JobDetails';
import ApplyJob from './pages/ApplyJob';
import MyApplications from './pages/MyApplications';
import Profile from './pages/Profile';
import SavedJobs from './pages/SavedJobs';
import IdeasList from './pages/IdeasList';
import PostJob from './pages/PostJob';
import MyPostedJobs from './pages/MyPostedJobs';
import './styles/index.css';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children, isLoggedIn }) => {
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function App() {
  const { isLoggedIn } = useSelector((state) => state.auth);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="app">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<JobsList />} />
            <Route path="/job/:jobId" element={<JobDetails />} />

            <Route
              path="/apply-job/:jobId"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <ApplyJob />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-applications"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <MyApplications />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/saved-jobs"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <SavedJobs />
                </ProtectedRoute>
              }
            />

            <Route
              path="/ideas"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <IdeasList />
                </ProtectedRoute>
              }
            />

            <Route
              path="/post-job"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <PostJob />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-posted-jobs"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <MyPostedJobs />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
