// startTransition is needed for the Sign out button, see handleSignOut.
import { startTransition } from "react";
import styles from "./styles.module.css";
import Logo from "../../assets/logo/vitmarie-logo.webp";
// LOGIN: CHANGED. useNavigate added, to go to the start page on sign out.
import { Link, NavLink, useNavigate } from "react-router";
import useMenuToggle from "./useMenuToggle";
// LOGIN: NEW import. The auth hook tells us if someone is logged in.
import { useAuth } from "../login/useAuth";

export default function Navbar() {
  // LOGIN: CHANGED. The placeholder `useState(false)` is replaced by the real
  // login state from AuthProvider. isLoggedIn is renamed to isSignedIn, so
  // the rest of the navbar code can stay exactly as it was.
  const { isLoggedIn: isSignedIn, logout } = useAuth();
  // LOGIN: NEW. Used by handleSignOut to go to the start page.
  const navigate = useNavigate();
  const {
    isOpen: isMenuOpen,
    close: closeMenu,
    toggle: toggleMenu,
  } = useMenuToggle();

  // LOGIN: NEW. Signs out and goes to the start page.
  // Both updates are wrapped in startTransition so React applies them in the
  // same render. Otherwise, when signing out while on /my-page, the
  // ProtectedRoute would redirect to /login before we reach the start page.
  // (Same fix and explanation as in routes/my-page/MyPage.jsx.)
  function handleSignOut() {
    closeMenu();
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  // LOGIN: CHANGED. When signed in we now show TWO things, "My Page" AND a
  // "Sign out" button. The <> </> (a "fragment") groups them without adding
  // an extra element to the HTML. The "signed out" part is unchanged.
  const accountLink = isSignedIn ? (
    <>
      <Link to="/my-page" className={styles.myPage} onClick={closeMenu}>
        My Page
      </Link>
      {/* LOGIN: NEW. A <button>, not a link: signing out is an action, not
          a page to go to. styles.signOut does not exist yet; the navbar
          owner can add a .signOut class to the CSS (until then the button
          just has no class, which is harmless). */}
      <button type="button" className={styles.signOut} onClick={handleSignOut}>
        Sign out
      </button>
    </>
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
