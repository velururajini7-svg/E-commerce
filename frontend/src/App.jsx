import { useState } from 'react'

const products = [
  { id: 1, name: 'Wireless Headphones Pro', price: 299.99, category: 'Electronics', rating: 4.8, reviews: 2341, badge: 'Best Seller', image: '🎧', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: 2, name: 'Smart Watch Ultra', price: 449.99, category: 'Wearables', rating: 4.9, reviews: 1893, badge: 'New', image: '⌚', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { id: 3, name: 'Premium Sneakers', price: 189.99, category: 'Fashion', rating: 4.7, reviews: 3120, badge: 'Trending', image: '👟', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { id: 4, name: 'Leather Backpack', price: 129.99, category: 'Accessories', rating: 4.6, reviews: 982, badge: '', image: '🎒', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
  { id: 5, name: 'Portable Speaker', price: 159.99, category: 'Electronics', rating: 4.5, reviews: 1567, badge: 'Hot Deal', image: '🔊', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { id: 6, name: 'Sunglasses Elite', price: 219.99, category: 'Fashion', rating: 4.8, reviews: 756, badge: '', image: '🕶️', gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
  { id: 7, name: 'Fitness Tracker Band', price: 99.99, category: 'Wearables', rating: 4.4, reviews: 2098, badge: 'Sale', image: '📱', gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
  { id: 8, name: 'Designer Wallet', price: 79.99, category: 'Accessories', rating: 4.3, reviews: 1234, badge: '', image: '👛', gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)' },
]

const categories = ['All', 'Electronics', 'Wearables', 'Fashion', 'Accessories']

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map(star => (
        <span key={star} className={star <= Math.round(rating) ? 'star filled' : 'star'}>★</span>
      ))}
      <span className="rating-text">{rating}</span>
    </div>
  )
}

function ProductCard({ product, onAddToCart }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`product-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <div className="product-image" style={{ background: product.gradient }}>
        <span className="product-emoji">{product.image}</span>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <StarRating rating={product.rating} />
        <p className="product-reviews">{product.reviews.toLocaleString()} reviews</p>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
            <span className="cart-icon">🛒</span> Add
          </button>
        </div>
      </div>
    </div>
  )
}

function CartSidebar({ cart, isOpen, onClose, onUpdateQty, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>
        {cart.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon">🛍️</span>
            <p>Your cart is empty</p>
            <p className="cart-empty-sub">Add some products to get started!</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image" style={{ background: item.gradient }}>
                    <span>{item.image}</span>
                  </div>
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">${item.price}</p>
                    <div className="cart-qty-controls">
                      <button onClick={() => onUpdateQty(item.id, -1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <button className="cart-item-remove" onClick={() => onRemove(item.id)}>🗑️</button>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <span className="cart-total-price">${total.toFixed(2)}</span>
              </div>
              <button className="checkout-btn">Checkout →</button>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [notification, setNotification] = useState(null)

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...product, qty: 1 }]
    })
    setNotification(`${product.name} added to cart!`)
    setTimeout(() => setNotification(null), 2000)
  }

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  return (
    <div className="app">
      {notification && <div className="notification">{notification}</div>}

      <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <span className="logo-icon">◆</span>
            <span className="logo-text">LuxeCart</span>
          </a>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              id="search-input"
            />
          </div>
          <div className="nav-actions">
            <button className="cart-btn" onClick={() => setCartOpen(true)} id="cart-button">
              <span>🛒</span>
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <span className="hero-tag">✨ Summer Collection 2026</span>
          <h1 className="hero-title">
            Discover <span className="gradient-text">Premium</span> Products
          </h1>
          <p className="hero-subtitle">
            Curated selection of the finest products. Elevate your lifestyle with our exclusive collection.
          </p>
          <div className="hero-actions">
            <a href="#products" className="btn-primary">Shop Now</a>
            <a href="#products" className="btn-secondary">Explore →</a>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-number">10K+</span><span className="stat-label">Products</span></div>
            <div className="stat"><span className="stat-number">50K+</span><span className="stat-label">Customers</span></div>
            <div className="stat"><span className="stat-number">4.9</span><span className="stat-label">Rating</span></div>
          </div>
        </div>
      </header>

      <main className="main" id="products">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Handpicked for you</p>
        </div>

        <div className="categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-results">
            <span>😕</span>
            <p>No products found. Try a different search or category.</p>
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="logo-icon">◆</span>
            <span className="logo-text">LuxeCart</span>
            <p>Premium shopping experience since 2024</p>
          </div>
          <div className="footer-links">
            <div><h4>Shop</h4><a href="#">All Products</a><a href="#">New Arrivals</a><a href="#">Best Sellers</a></div>
            <div><h4>Support</h4><a href="#">Help Center</a><a href="#">Returns</a><a href="#">Contact Us</a></div>
            <div><h4>Company</h4><a href="#">About</a><a href="#">Careers</a><a href="#">Blog</a></div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 LuxeCart. All rights reserved.</p>
        </div>
      </footer>

      <CartSidebar cart={cart} isOpen={cartOpen} onClose={() => setCartOpen(false)} onUpdateQty={updateQty} onRemove={removeFromCart} />
    </div>
  )
}