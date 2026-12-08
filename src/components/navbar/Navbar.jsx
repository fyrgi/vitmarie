import { useState } from "react";
import styles from "./styles.module.css";
import Logo from "../../assets/logo/vitmarie-logo.webp";
import { Link, NavLink } from "react-router";

export default function Navbar() {
  const [isSignedIn, setIsSignedIn] = useState(false);

  const accountLink = isSignedIn ? (
    <Link to="/my-page" className={styles.myPage}>
      My Page
    </Link>
  ) : (
    <Link to="/login" className={styles.signin}>
      Sign in
    </Link>
  );

  return (
    <nav className={styles.navbar}>
      <Link to="/">
        <img src={Logo} alt="Logo" className={styles.logo} />
      </Link>
      <div className={styles.links}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/cart">Cart</NavLink>
      </div>
      {accountLink}
    </nav>
  );
}
