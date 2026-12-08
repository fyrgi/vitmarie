import { useState } from "react";
import styles from "./styles.module.css";
import Logo from "../../assets/logo/vitmarie-logo.webp";
import { Link, NavLink } from "react-router";
import useMenuToggle from "../../hooks/useMenuToggle";

export default function Navbar() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const {
    isOpen: isMenuOpen,
    close: closeMenu,
    toggle: toggleMenu,
  } = useMenuToggle();

  const accountLink = isSignedIn ? (
    <Link to="/my-page" className={styles.myPage} onClick={closeMenu}>
      My Page
    </Link>
  ) : (
    <Link to="/login" className={styles.signin} onClick={closeMenu}>
      Sign in
    </Link>
  );

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logoLink} onClick={closeMenu}>
        <img src={Logo} alt="Logo" className={styles.logo} />
      </Link>

      <div
        id="primary-navigation"
        className={`${styles.links} ${isMenuOpen ? styles.linksOpen : ""}`}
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

      <div className={styles.actions}>
        {accountLink}
        <button
          type="button"
          className={`${styles.menuButton} ${
            isMenuOpen ? styles.menuButtonOpen : ""
          }`}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={toggleMenu}
        >
          <span className={styles.menuBar} aria-hidden="true" />
          <span className={styles.menuBar} aria-hidden="true" />
          <span className={styles.menuBar} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
