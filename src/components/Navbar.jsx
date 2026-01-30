import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

function Header() {
  const [siteInfo, setSiteInfo] = useState(null)

  useEffect(() => {
    fetch('/posts.json')
      .then(response => response.json())
      .then(data => setSiteInfo(data.siteInfo))
      .catch(err => console.error('Error fetching site info:', err))
  }, [])

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom sticky-top">
      <div className="container">
        {/* Logo with icon and tagline */}
        <Link className="logo-group" to="/">
          <div className="logo-img-wrapper">
            <img 
              alt="Photography Logo" 
              className="logo-img" 
              src="/assets/logo-GdqARQRt.png"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/favicon.png"; // Fallback if user hasn't added the file yet
              }}
            />
          </div>
          <div className="logo-text-wrapper">
            <span className="logo-name">عدسة</span>
            <span className="logo-tagline">عالم التصوير الفوتوغرافي</span>
          </div>
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Navigation Links - Centered */}
          <ul className="navbar-nav mx-auto nav-pills-custom">
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link nav-link-pill ${isActive ? 'active' : ''}`} 
                to="/"
              >
                الرئيسية
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link nav-link-pill ${isActive ? 'active' : ''}`} 
                to="/blog"
              >
                المدونة
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link nav-link-pill ${isActive ? 'active' : ''}`} 
                to="/about"
              >
                من نحن
              </NavLink>
            </li>
          </ul>
          
          {/* Right side - Search and CTA */}
          <div className="d-flex align-items-center gap-3">
            <Link to="/blog" className="btn btn-link nav-search-btn">
              <i className="fas fa-search"></i>
            </Link>
            <Link to="/blog" className="btn btn-primary-custom">
              ابدأ القراءة
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header
