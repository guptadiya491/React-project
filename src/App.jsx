import "./App.css";

const products = [
  {
    id: 1,
    category: "Electronics",
    name: "Product 1",
    price: 10,
  },
  {
    id: 2,
    category: "Home",
    name: "Product 2",
    price: 20,
  },
  {
    id: 3,
    category: "Garden",
    name: "Product 3",
    price: 30,
  },
  {
    id: 4,
    category: "Sports",
    name: "Product 4",
    price: 40,
  },
];

function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          ShopEasy
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        <button className="login-btn">
          Login
        </button>

      </nav>


      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">

          <h1>Find products you love</h1>

          <p>
            Discover our latest products at amazing prices!
          </p>

          <button className="shop-btn">
            Shop Now
          </button>

        </div>


        <div className="hero-image">

          <div className="cube cube-top"></div>

          <div className="cube cube-bottom"></div>

        </div>

      </section>


      {/* PRODUCTS SECTION */}
      <section className="products-section">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <p className="category">
              {product.category}
            </p>

            <h2>
              {product.name}
            </h2>

            <p className="price">
              ${product.price}
            </p>

            <button className="buy-btn">
              Buy Now
            </button>

          </div>

        ))}

      </section>

    </div>
  );
}

export default App;