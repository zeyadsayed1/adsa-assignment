import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  const [siteInfo, setSiteInfo] = useState(null)
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetch('/posts.json')
      .then(response => response.json())
      .then(data => {
        setSiteInfo(data.siteInfo)
        setCategories(data.categories)
      })
      .catch(err => console.error('Error fetching footer data:', err))
  }, [])

  return (
    <footer className="footer-section pt-5 position-relative overflow-hidden">
      <div className="orb orb-orange" style={{ width: '200px', height: '200px', bottom: '-50px', right: '10%', opacity: 0.1 }}></div>
      <div className="container">
        <div className="row g-4 mb-5">
          <div className="col-lg-4">
            <Link className="logo-group mb-3" to="/">
              <div className="logo-img-wrapper">
                <img 
                  alt="Photography Logo" 
                  className="logo-img" 
                  src="/assets/logo-GdqARQRt.png"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/favicon.png";
                  }}
                />
              </div>
              <div className="logo-text-wrapper">
                <span className="logo-name">عدسة</span>
                <span className="logo-tagline">عالم التصوير الفوتوغرافي</span>
              </div>
            </Link>
            <p className="text-secondary mb-4">
              {siteInfo?.description || 'مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.'}
            </p>
            <div className="social-links d-flex gap-3">
              {siteInfo?.social && Object.entries(siteInfo.social).map(([platform, url]) => (
                <a key={platform} href={url} className="social-link" target="_blank" rel="noopener noreferrer">
                  <i className={`fab fa-${platform}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="col-md-4 col-lg-2">
            <h5 className="footer-title">روابط سريعة</h5>
            <ul className="footer-links list-unstyled">
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/blog">المدونة</Link></li>
              <li><Link to="/about">من نحن</Link></li>
            </ul>
          </div>

          <div className="col-md-4 col-lg-3">
            <h5 className="footer-title">التصنيفات</h5>
            <ul className="footer-links list-unstyled">
              {categories.map((cat, index) => (
                <li key={index}>
                  <Link to={`/blog?category=${cat.name}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4 col-lg-3">
            <h5 className="footer-title">تواصل معنا</h5>
            <ul className="footer-links list-unstyled">
              <li>
                <a href={`mailto:${siteInfo?.email || 'hello@adasah.com'}`} className="d-flex align-items-center gap-2">
                  <i className="fas fa-envelope" style={{ color: '#f97316' }}></i>
                  {siteInfo?.email || 'hello@adasah.com'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom py-4 text-center border-top border-dark">
          <p className="text-secondary mb-0">
            جميع الحقوق محفوظة &copy; {new Date().getFullYear()} {siteInfo?.name || 'عدسة'}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
