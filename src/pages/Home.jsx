import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard'

function Home() {
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetch('/posts.json')
      .then(response => response.json())
      .then(data => {
        setPosts(data.posts)
        setCategories(data.categories)
      })
      .catch(err => console.error('Error fetching posts:', err))
  }, [])

  const getCategoryColor = (catName) => {
    const cat = categories.find(c => c.name === catName)
    return cat ? cat.color : 'orange'
  }

  const featuredPosts = posts.filter(post => post.featured)
  const latestPosts = posts.slice(0, 6)

  return (
    <div className="animate-up overflow-hidden position-relative">
      {/* Background Orbs */}
      <div className="orb orb-orange animate-float" style={{ width: '400px', height: '400px', top: '-10%', left: '-10%' }}></div>
      <div className="orb orb-yellow animate-float" style={{ width: '300px', height: '300px', top: '20%', right: '-5%', animationDelay: '2s' }}></div>

      {/* Hero Section */}
      <section className="hero-section py-5 mb-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 hero-content">
              <span className="hero-badge mb-3">
                <span className="badge-dot"></span>
                مرحباً في عدسة
              </span>
              <h1 className="hero-title mb-4">
                اكتشف فن <span className="gradient-text">التصوير الفوتوغرافي</span> بأعين المحترفين
              </h1>
              <p className="hero-description mb-5">
                نحن هنا لنلهمك ونعلمك كيفية التقاط أجمل اللحظات. دروس حصرية، تقنيات حديثة،
                ومراجعات صادقة لأفضل المعدات.
              </p>
              <div className="hero-buttons d-flex gap-3">
                <Link to="/blog" className="btn btn-primary-custom">
                  استكشف المقالات <i className="fas fa-arrow-left"></i>
                </Link>
                <Link to="/about" className="btn btn-secondary-custom">
                  تعرف علينا
                </Link>
              </div>

              {/* Stats Section */}
              <div className="hero-stats mt-5 d-flex gap-4">
                <div className="hero-stat-card">
                  <div className="stat-number">500+</div>
                  <div className="stat-text">مقالة تعليمية</div>
                </div>
                <div className="hero-stat-card">
                  <div className="stat-number">50k+</div>
                  <div className="stat-text">متابع شغوف</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="hero-image-wrapper position-relative">
                <div className="hero-main-img shadow-lg rounded-4 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=800&h=600&fit=crop" 
                    alt="Photography gear" 
                    className="w-100 h-100 object-cover"
                  />
                </div>
                <div className="hero-floating-card glass-card p-3 rounded-4 position-absolute bottom-0 start-0 m-3 shadow-lg">
                  <div className="d-flex align-items-center gap-3">
                    <div className="floating-icon">
                      <i className="fas fa-camera-retro fa-2x text-orange"></i>
                    </div>
                    <div>
                      <div className="fw-bold">أحدث الكاميرات</div>
                      <div className="text-secondary small">مراجعات تقنية شاملة</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">مقالات مميزة</h2>
            <div className="section-divider mx-auto"></div>
          </div>
          <div className="row g-4">
            {featuredPosts.slice(0, 3).map(post => (
              <div key={post.id} className="col-md-4">
                <PostCard 
                  post={post} 
                  categoryColor={getCategoryColor(post.category)} 
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-5 bg-secondary-custom">
        <div className="container text-center">
          <h2 className="section-title mb-5">تصفح حسب التصنيف</h2>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {categories.map((cat, index) => (
              <Link 
                key={index} 
                to={`/blog?category=${cat.name}`} 
                className={`category-pill category-${cat.color}`}
              >
                {cat.name}
                <span className="category-count">{cat.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-5">
        <div className="container">
          <div className="section-header d-flex justify-content-between align-items-center mb-5">
            <h2 className="section-title mb-0">آخر المقالات</h2>
            <Link to="/blog" className="btn btn-outline-custom">مشاهدة الكل</Link>
          </div>
          <div className="row g-4">
            {latestPosts.map(post => (
              <div key={post.id} className="col-md-6 col-lg-4">
                <PostCard 
                  post={post} 
                  categoryColor={getCategoryColor(post.category)} 
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
