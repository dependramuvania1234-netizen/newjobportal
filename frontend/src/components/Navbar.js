// Navbar Component
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../redux/slices/authSlice';
import '../styles/navbar.css';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    setMobileMenuOpen(false);
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-brand">
          <Link to="/" className="brand-logo" onClick={closeMenu}>
            <span className="brand-icon">💼</span>
            <span>
              <span className="brand-job">Job</span>
              <span className="brand-portal">Portal</span>
            </span>
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className={`menu-toggle${mobileMenuOpen ? ' open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        {/* Nav Links */}
        <ul className={`nav-menu${mobileMenuOpen ? ' active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={closeMenu}>Jobs</Link>
          </li>

          {isLoggedIn ? (
            <>
              {/* Job Seeker Navigation */}
              {(!user?.role || user.role === 'job_seeker') && (
                <>
                  <li className="nav-item">
                    <Link to="/my-applications" className="nav-link" onClick={closeMenu}>My Applications</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/saved-jobs" className="nav-link" onClick={closeMenu}>Saved Jobs</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/profile" className="nav-link" onClick={closeMenu}>Profile</Link>
                  </li>
                </>
              )}

              {/* Recruiter Navigation */}
              {user?.role === 'recruiter' && (
                <>
                  <li className="nav-item">
                    <Link to="/post-job" className="nav-link" onClick={closeMenu}>Post Job</Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/my-posted-jobs" className="nav-link" onClick={closeMenu}>My Jobs</Link>
                  </li>
                </>
              )}

              {/* Common for all logged-in users */}
              <li className="nav-item">
                <Link to="/ideas" className="nav-link" onClick={closeMenu}>Ideas</Link>
              </li>

              <li className="nav-item">
                <span className="nav-user">
                  👤 {user?.first_name || user?.username}
                </span>
              </li>
              <li className="nav-item">
                <button className="nav-button logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-button login-btn" onClick={closeMenu}>Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-button register-btn" onClick={closeMenu}>Get Started</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
