import { Link } from "react-router";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/about">About Us</Link>
      <Link to="/cart">Cart</Link>
    </nav>
  );
}
