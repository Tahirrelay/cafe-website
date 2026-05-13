import "./App.css";

function App() {
  return (
    <div>

      {/* HEADER */}
      <header className="header">
        <h2>My Website</h2>
        <nav>
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <div className="main-container">

        {/* SIDEBAR */}
        <div className="sidebar">
          <i className="fa fa-home"></i>
          <i className="fa fa-user"></i>
          <i className="fa fa-shopping-cart"></i>
          <i className="fa fa-cog"></i>
        </div>

        {/* CONTENT */}
        <div className="content">

          <h2>Products</h2>

          <div className="card">
            <img src="https://picsum.photos/300/200" alt="img" />
            <h4>Product 1</h4>
            <button>Add to Cart</button>
          </div>

          <div className="card">
            <img src="https://picsum.photos/301/200" alt="img" />
            <h4>Product 2</h4>
            <button>Add to Cart</button>
          </div>

        </div>

      </div>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 My Website | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;