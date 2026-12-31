import { useState } from "react";
import './App.css';

function App() {

  const [cart, setCart] = useState([]);

  // ADD TO CART
  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.name === product
    );

    if (existingProduct) {

      setCart(
        cart.map((item) =>
          item.name === product
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

    } else {

      setCart([
        ...cart,
        { name: product, quantity: 1 }
      ]);

    }
  };

  // UPDATE QUANTITY
  const updateQuantity = (product, change) => {

    setCart(
      cart
        .map((item) =>
          item.name === product
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

  };

   return (
    <div className="website">

      {/* HEADER */}
      <header className="header">

        <div className="logo">
          <img src="/images/logo.webp.png" alt="Zyphora Logo" />
        </div>

        <nav className="navbar">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </nav>

        <div className="header-right">
          <input type="text" placeholder="Search products..." />
          <button className="cart-btn">
           Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
          </button>
        </div>

      </header>

      {/* HERO BANNER */}
      <main>

        <section className="hero" id="home">
          <div className="hero-content">
            <p>NEW COLLECTION 2026</p>
            <h2>Discover Your<br />Own Style</h2>
            <span>Fashion that makes you feel confident.</span>
            <br />
            <a href="#shop" className="shop-btn">SHOP NOW</a>
           
          </div>
        </section>

        {/* PRODUCT CATEGORIES */}
        <section className="categories" id="categories">

          <div className="section-heading">
            <p>EXPLORE OUR COLLECTION</p>
            <h2>Shop By Category</h2>
          </div>

          <div className="category-container">

            <div className="category-card">
             <img src="/images/women1.jpg" alt="Women's Wear" />
              <div className="category-info">
                <h3>Women's Wear</h3>
                </div>
            </div>

            <div className="category-card">
              <img src="/images/men1.webp" alt="Men's Wear" />

              <div className="category-info">
                <h3>Men's Wear</h3>
                </div>
            </div>

            <div className="category-card">
              <img src="/images/accessories.jpg" alt="Accessories" />
              <div className="category-info">
                <h3>Accessories</h3>
                 </div>
            </div>

          </div>
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="products" id="shop">

          <div className="section-heading">
            <p>OUR COLLECTION</p>
            <h2>Featured Products</h2>
          </div>

          <div className="product-container">

            <div className="product-card">
             <img src="/images/dress1.webp" alt="White T-Shirt" />
              <h3>Classic White T-Shirt</h3>
              <p>Rs. 2,000</p>
              <button className="add-cart-btn" onClick={() => addToCart("Classic White T-Shirt")}>
                Add to Cart
              </button>
            </div>

            <div className="product-card">
              <img src="/images/dress2.jpg" alt="Product 2" />
              <h3>Classic Blue Jeans</h3>
              <p>Rs. 2,999</p>
              <button className="add-cart-btn" onClick={() => addToCart("Classic Blue Jeans")}>
                Add to Cart
              </button>
            </div>

            <div className="product-card">
              <img src="/images/dress3.webp" alt="Product 3" />
              <h3>Casual Jacket</h3>
              <p>Rs. 4,999</p>
              <button className="add-cart-btn" onClick={() => addToCart("Casual Jacket")}>
                Add to Cart
              </button>
            </div>

            <div className="product-card">
              <img src="/images/dress4.jpg" alt="Product 4" />
              <h3>Modern Fashion Outfit</h3>
              <p>Rs. 1,999</p>
              <button className="add-cart-btn" onClick={() => addToCart("Modern Fashion Outfit")}>
                Add to Cart
              </button>
            </div>

          </div>
          {/* BEST SELLING PRODUCTS */}
<section className="products" id="best-selling">

  <div className="section-heading">
    <p>OUR POPULAR COLLECTION</p>
    <h2>Best Selling Products</h2>
  </div>

  <div className="product-container">

    <div className="product-card">
      <img src="/images/dress8.jpg.jpg" alt="Elegant Fashion Dress" />
      <h3>Elegant Fashion Dress</h3>
      <p>Rs. 3,499</p>
      <button className="add-cart-btn" onClick={() => addToCart("Elegant Fashion Dress")}>
        Add to Cart
      </button>
    </div>

    <div className="product-card">
      <img src="/images/dress9.jpg" alt="Casual Summer Outfit" />
      <h3>Casual Summer Outfit</h3>
      <p>Rs. 2,999</p>
      <button className="add-cart-btn" onClick={() => addToCart("Casual Summer Outfit")}>
        Add to Cart
      </button>
    </div>

    <div className="product-card">
      <img src="/images/dress7.jpg" alt="Classic Style Outfit" />
      <h3>Classic Style Outfit</h3>
      <p>Rs. 3,999</p>
      <button className="add-cart-btn" onClick={() => addToCart("Classic Style Outfit")}>
        Add to Cart
      </button>
    </div>

  </div>

</section>
        </section>
            
            {/* SHOPPING CART */}
<section className="shopping-cart" id="cart">

  <div className="section-heading">
    <p>YOUR SELECTION</p>
    <h2>Shopping Cart</h2>
  </div>

  {cart.length === 0 ? (
    <p className="empty-cart">Your cart is empty.</p>
  ) : (

    <div className="cart-container">

      {cart.map((item) => (

        <div className="cart-item" key={item.name}>

          <h3>{item.name}</h3>

          <div className="quantity-controls">

            <button onClick={() => updateQuantity(item.name, -1)}>
              -
            </button>

            <span>{item.quantity}</span>

            <button onClick={() => updateQuantity(item.name, 1)}>
              +
            </button>

          </div>

        </div>

      ))}

    </div>

  )}

</section>
      </main>

{/* FOOTER */}
<footer className="footer">

  <div className="footer-content">

    <div className="footer-about">
     <img
  src="/images/lo2.webp.png"
  alt="ZYPHORA Logo"
  className="footer-logo"
/>
      <p>Discover your own style with fashion that makes you feel confident.</p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#shop">Shop</a>
      <a href="#categories">Categories</a>
    </div>

    <div className="footer-contact">
      <h3>Contact Us</h3>
      <p>Email: info@zyphora.com</p>
      <p>Location: Karachi, Pakistan</p>
    </div>

  </div>

  </footer>

    </div>
  );
}

export default App;
