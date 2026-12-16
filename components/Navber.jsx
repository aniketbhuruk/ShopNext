import Aniket from '../src/assets/image/logo.jpg';
import searchIcon from '../src/assets/icon/serach icon .svg';
import cartIcon from '../src/assets/icon/cart-shopping-solid-full.svg';
import { useNavigate } from 'react-router-dom';
import '../components/Navber.css';
function Navbar({ page, cartCount }) {
  const navigate = useNavigate();

  return (
    <>
      {/* Top Shipping Bar */}
      <div className="top-bar">
        <div className="container-fluid">
          <span className="new-badge">NEW</span>
          Free shipping on orders above ₹499 | Easy 7-day returns
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          {/* Logo */}
          <button className="navbar-brand border-0 bg-transparent p-0" type="button" onClick={() => navigate('home')}>
            <img src={Aniket} alt="ShopKart" className="shopkart-logo" />
          </button>

          <div className="dropdown category-dropdown">
            <button
              className="category-btn dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              All Categories
            </button>

            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#">Electronics</a></li>
              <li><a className="dropdown-item" href="#">Fashion</a></li>
              <li><a className="dropdown-item" href="#">Home &amp; Kitchen</a></li>
              <li><a className="dropdown-item" href="#">Beauty &amp; Personal Care</a></li>
              <li><a className="dropdown-item" href="#">Sports &amp; Fitness</a></li>
              <li><a className="dropdown-item" href="#">Books &amp; Stationery</a></li>
            </ul>
          </div>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#shopKartNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation */}
          <div className="collapse navbar-collapse" id="shopKartNavbar">
            <ul className="navbar-nav main-nav">
              <li className="nav-item">
                <button className={`nav-link border-0 bg-transparent ${page === 'home' ? 'active' : ''}`} type="button" onClick={() => navigate('home')}>Home</button>
              </li>
              <li className="nav-item">
                <button className={`nav-link border-0 bg-transparent ${page === 'products' ? 'active' : ''}`} type="button" onClick={() => navigate('/products')}>Products</button>
              </li>
              <li className="nav-item"><button className="nav-link border-0 bg-transparent" type="button" onClick={() => navigate('products')}>Deals</button></li>
              <li className="nav-item"><button className="nav-link border-0 bg-transparent" type="button" onClick={() => navigate('home')}>About Us</button></li>
              <li className="nav-item"><button className="nav-link border-0 bg-transparent" type="button" onClick={() => navigate('login')}>Contact</button></li>
            </ul>

            {/* Search */}
            <div className="search-box">
              <input type="text" placeholder="Search for products..." />
              <button className="search-btn">
                <img src={searchIcon} alt="Search" />
              </button>
            </div>

            {/* Icons */}
            <div className="nav-actions">
              <button type="button" className="border-0 bg-transparent p-0" onClick={() => navigate('login')} aria-label="Wishlist">♡</button>

              <button type="button" className="cart-wrapper border-0 bg-transparent p-0" onClick={() => navigate('cart')} aria-label={`Cart with ${cartCount} items`}>
                <img src={cartIcon} alt="Cart" className="nav-icon" />
                <span className="cart-count">{cartCount}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;