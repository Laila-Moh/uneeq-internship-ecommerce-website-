import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Checkout from "./components/Checkout";

function Home() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const products = [
    {
      id: 1,
      name: "Smartphone X",
      category: "Electronics",
      price: 699,
      image: "https://m.media-amazon.com/images/I/71yTvU9VgdL._AC_SL1500_.jpg",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      category: "Audio",
      price: 149,
      image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SL1500_.jpg",
    },
    {
      id: 3,
      name: "Smartwatch",
      category: "Wearables",
      price: 199,
      image: "https://m.media-amazon.com/images/I/71rhrO49SmL._AC_SL1500_.jpg",
    },
    {
      id: 4,
      name: "Gaming Laptop",
      category: "Computers",
      price: 1299,
      image: "https://m.media-amazon.com/images/I/71pC69I3lzL._AC_SL1500_.jpg",
    },
    {
      id: 5,
      name: "Wireless Earbuds",
      category: "Audio",
      price: 89,
      image:
        "https://media.istockphoto.com/id/2159165762/photo/wireless-earbuds-case-isolated-on-white-background-with-clipping-path.webp?a=1&b=1&s=612x612&w=0&k=20&c=fSmQS683bfcfjLwRS3fjzQWR1LW9-1z-im84i6jbqGU=",
    },
  ];

  const addToCart = (product) => {
    if (!cart.find((item) => item.id === product.id)) {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // 🔍 Filter & Search Logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "All" || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <header className="navbar">
        <div className="logo">ShopEase</div>
        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">Cart ({cart.length})</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-text">
          <h1>Shop Smart. Live Better.</h1>
          <p>Discover trending products at unbeatable prices.</p>
          <a href="#products" className="shop-btn">
            Shop Now
          </a>
        </div>
      </section>

      {/* Search + Filter Section */}
      <section className="filter-section">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Audio">Audio</option>
          <option value="Wearables">Wearables</option>
          <option value="Computers">Computers</option>
        </select>
      </section>

      {/* Products Section */}
      <section id="products" className="product-section">
        <h2>Our Products</h2>
        <div className="product-list">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>${product.price}</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            ))
          ) : (
            <p className="no-results">No products found.</p>
          )}
        </div>
      </section>

      {/* Cart Section */}
      <section id="cart" className="cart-section">
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h4>{item.name}</h4>
                  <p>${item.price}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
            <div className="cart-total">
              <p>Total: ${total}</p>
              <Link
                to="/checkout"
                state={{ cart, total }}
                className="checkout-button"
              >
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </section>

      <footer className="footer">
        <p>© 2025 ShopEase. Built with ❤️ by Laila.</p>
      </footer>
    </>
  );
}
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </Router>
  );
}


export default App;
