import { useState, useEffect, useRef } from 'react';
import './index.css';

// Product data with embedded videos
const PRODUCTS = [
  {
    id: 1,
    name: '💝 Romantic Dinner Set',
    description: 'A beautiful candlelit dinner setup with premium tableware, rose petals, and ambient lighting for an unforgettable evening.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  },
  {
    id: 2,
    name: '🌹 Luxury Rose Bouquet',
    description: 'Premium arrangement of 99 red roses with baby\'s breath, elegantly wrapped in silk ribbon. Includes a personalized love note.',
    price: 200,
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&q=80',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4'
  },
  {
    id: 3,
    name: '💍 Diamond Heart Necklace',
    description: 'Exquisite sterling silver necklace featuring a heart-shaped pendant with genuine diamonds. Comes in a luxury gift box.',
    price: 500,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4'
  }
];

function App() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('shop');
  const [loveBalance, setLoveBalance] = useState(0);
  const [photos, setPhotos] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedBalance = localStorage.getItem('loveBalance');
    const savedPhotos = localStorage.getItem('photos');
    const savedCart = localStorage.getItem('cart');
    const savedOrders = localStorage.getItem('orders');

    if (savedBalance) setLoveBalance(parseInt(savedBalance));
    if (savedPhotos) setPhotos(JSON.parse(savedPhotos));
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));

    // Hide loading screen after 3.5 seconds
    setTimeout(() => setLoading(false), 3500);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('loveBalance', loveBalance.toString());
  }, [loveBalance]);

  useEffect(() => {
    localStorage.setItem('photos', JSON.stringify(photos));
  }, [photos]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // Handle photo upload
  const handlePhotoUpload = (event) => {
    const files = Array.from(event.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newPhoto = {
          id: Date.now() + Math.random(),
          url: e.target.result,
          timestamp: new Date().toISOString()
        };
        setPhotos(prev => [...prev, newPhoto]);
        setLoveBalance(prev => prev + 10);
      };
      reader.readAsDataURL(file);
    });
  };

  // Delete photo
  const deletePhoto = (photoId) => {
    setPhotos(prev => prev.filter(p => p.id !== photoId));
    setLoveBalance(prev => Math.max(0, prev - 10));
  };

  // Add to cart
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      alert('This item is already in your cart! 💕');
    } else {
      setCart(prev => [...prev, product]);
    }
  };

  // Remove from cart
  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  // Calculate total
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  // Checkout
  const handleCheckout = () => {
    if (loveBalance >= cartTotal) {
      const newOrder = {
        id: Date.now(),
        items: [...cart],
        total: cartTotal,
        status: 'In Delivery',
        orderDate: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()
      };
      setOrders(prev => [...prev, newOrder]);
      setLoveBalance(prev => prev - cartTotal);
      setCart([]);
      setActiveTab('delivery');
      alert('Order placed successfully! 💝 Your gift is on the way!');
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="floating-hearts">
          <div className="heart">❤️</div>
          <div className="heart">💕</div>
          <div className="heart">💖</div>
          <div className="heart">💗</div>
          <div className="heart">💝</div>
        </div>
        <div className="plane-animation">
          <div className="plane">✈️</div>
        </div>
        <h1 className="loading-text">Flying Love from Thailand to China</h1>
        <p className="loading-subtext">Preparing your romantic journey...</p>
        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">
          <span>💝</span>
          Love Shop
          <span>💝</span>
        </h1>
        <div className="love-balance">
          <span>Your Love Balance:</span>
          <span className="balance-amount">
            {loveBalance} <span>❤️</span>
          </span>
        </div>
      </header>

      {/* Navigation */}
      <nav className="nav-tabs">
        <button
          className={`nav-tab ${activeTab === 'shop' ? 'active' : ''}`}
          onClick={() => setActiveTab('shop')}
        >
          🛍️ Shop
        </button>
        <button
          className={`nav-tab ${activeTab === 'currency' ? 'active' : ''}`}
          onClick={() => setActiveTab('currency')}
        >
          📸 Earn Loves
        </button>
        <button
          className={`nav-tab ${activeTab === 'cart' ? 'active' : ''}`}
          onClick={() => setActiveTab('cart')}
        >
          🛒 Cart
          {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
        </button>
        <button
          className={`nav-tab ${activeTab === 'delivery' ? 'active' : ''}`}
          onClick={() => setActiveTab('delivery')}
        >
          🚚 Delivery
        </button>
      </nav>

      {/* Shop Tab */}
      {activeTab === 'shop' && (
        <div className="shop-grid">
          {PRODUCTS.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              <video className="product-video" controls muted>
                <source src={product.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <div className="product-price">
                    {product.price} <span>❤️</span>
                  </div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                    disabled={cart.some(item => item.id === product.id)}
                  >
                    {cart.some(item => item.id === product.id) ? '✓ In Cart' : '+ Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Love Currency Tab */}
      {activeTab === 'currency' && (
        <div className="love-currency-section">
          <h2 className="section-title">
            <span>💕</span>
            Earn Love Currency
            <span>💕</span>
          </h2>
          <div className="upload-area" onClick={() => fileInputRef.current?.click()}>
            <div className="upload-icon">📷</div>
            <div className="upload-text">Upload Photos to Earn Loves!</div>
            <div className="upload-subtext">1 Photo = 10 ❤️ Loves</div>
          </div>
          <div className="upload-buttons">
            <button className="upload-btn" onClick={() => cameraInputRef.current?.click()}>
              📸 Take Photo
            </button>
            <button className="upload-btn" onClick={() => fileInputRef.current?.click()}>
              🖼️ Upload from Device
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhotoUpload}
          />
          
          {photos.length > 0 && (
            <>
              <h3 className="section-title" style={{ marginTop: '40px', fontSize: '1.5rem' }}>
                Your Photo Gallery ({photos.length} photos)
              </h3>
              <div className="photo-gallery">
                {photos.map(photo => (
                  <div key={photo.id} className="gallery-item">
                    <img src={photo.url} alt="Uploaded" className="gallery-image" />
                    <button
                      className="delete-photo"
                      onClick={() => deletePhoto(photo.id)}
                      title="Delete photo"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Shopping Cart Tab */}
      {activeTab === 'cart' && (
        <div className="cart-container">
          <h2 className="section-title">
            <span>🛒</span>
            Shopping Cart
            <span>🛒</span>
          </h2>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛍️</div>
              <h3>Your cart is empty</h3>
              <p>Add some lovely items from the shop!</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    <div className="cart-item-info">
                      <h3 className="cart-item-name">{item.name}</h3>
                      <div className="cart-item-price">
                        {item.price} <span>❤️</span>
                      </div>
                    </div>
                    <button
                      className="remove-from-cart"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <div className="cart-total">
                  <span>Total:</span>
                  <span>{cartTotal} ❤️</span>
                </div>
                <div className="cart-total" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
                  <span>Your Balance:</span>
                  <span>{loveBalance} ❤️</span>
                </div>
                <button
                  className="checkout-btn"
                  onClick={handleCheckout}
                  disabled={loveBalance < cartTotal}
                >
                  {loveBalance >= cartTotal ? '💝 Checkout' : '🔒 Insufficient Loves'}
                </button>
                {loveBalance < cartTotal && (
                  <p className="insufficient-funds">
                    You need {cartTotal - loveBalance} more ❤️ loves to checkout!
                    <br />
                    Upload {Math.ceil((cartTotal - loveBalance) / 10)} more photos to earn enough loves.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Delivery Tracking Tab */}
      {activeTab === 'delivery' && (
        <div className="delivery-container">
          <h2 className="section-title">
            <span>🚚</span>
            Delivery Tracking
            <span>🚚</span>
          </h2>
          {orders.length === 0 ? (
            <div className="no-orders">
              <div className="no-orders-icon">📦</div>
              <h3>No orders yet</h3>
              <p>Your orders will appear here after checkout</p>
            </div>
          ) : (
            orders.map(order => (
              <div key={order.id} className="order-item">
                <div className="order-header">
                  <div className="order-id">Order #{order.id}</div>
                  <div className="order-status">{order.status}</div>
                </div>
                <div className="order-items-list">
                  {order.items.map(item => (
                    <div key={item.id} className="order-product">
                      <img src={item.image} alt={item.name} className="order-product-image" />
                      <div className="order-product-name">{item.name}</div>
                      <div className="product-price">{item.price} ❤️</div>
                    </div>
                  ))}
                </div>
                <div className="delivery-animation">
                  <div className="delivery-truck">🚚💨</div>
                  <div className="delivery-text">Your love is on the way!</div>
                  <div className="estimated-delivery">
                    Estimated Delivery: {order.estimatedDelivery}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;
