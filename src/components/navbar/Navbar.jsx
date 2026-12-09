import { useState } from "react";
import "./styles.css";
import Logo from "../../assets/logo/vitmarie-logo.webp";
import { Link, NavLink } from "react-router";
import useMenuToggle from "./useMenuToggle";

export default function Navbar() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const {
    isOpen: isMenuOpen,
    close: closeMenu,
    toggle: toggleMenu,
  } = useMenuToggle();

  const accountLink = isSignedIn ? (
    <Link to="/my-page" className="navbar__my-page" onClick={closeMenu}>
      My Page
    </Link>
  ) : (
    <Link to="/login" className="navbar__signin" onClick={closeMenu}>
      Sign in
    </Link>
  );

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__logo-link" onClick={closeMenu}>
        <img src={Logo} alt="Logo" className="navbar__logo" />
      </Link>

      <div
        id="primary-navigation"
        className={`navbar__links ${isMenuOpen ? "navbar__links--open" : ""}`}
      >
        <NavLink to="/" onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/products" onClick={closeMenu}>
          Products
        </NavLink>
        <NavLink to="/about" onClick={closeMenu}>
          About Us
        </NavLink>
        <NavLink to="/cart" onClick={closeMenu}>
          Cart
        </NavLink>
      </div>

      <div className="navbar__actions">
        {accountLink}
        <button
          type="button"
          className={`navbar__menu-button ${
            isMenuOpen ? "navbar__menu-button--open" : ""
          }`}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={toggleMenu}
        >
          <span className="navbar__menu-bar" aria-hidden="true" />
          <span className="navbar__menu-bar" aria-hidden="true" />
          <span className="navbar__menu-bar" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
