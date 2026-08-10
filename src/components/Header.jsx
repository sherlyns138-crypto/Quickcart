import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Header.css';

function Header({ searchTerm, onSearchChange }) {
  const { getTotalItems, toggleCart } = useCart();

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-top">
          <Link to="/" className="header-logo">
            Shop
          </Link>

          <div className="search-container">
            <input
              className="search-input"
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <nav className="header-nav">
            <Link to="/" className="nav-link">
              Home
            </Link>

            <button className="nav-link" onClick={toggleCart}>
              🛒 Cart ({getTotalItems()})
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;