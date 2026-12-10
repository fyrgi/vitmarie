import { Link } from "react-router";
import CartItem from "../../components/cart/CartItem";
import OrderSummary from "../../components/cart/OrderSummary";
import "./Cart.css";

export default function Cart() {
  return (
    <main className="cart-page">
      <div className="cart-page__content">
        <div className="cart-page__header">
          <h1>Your cart (item count)</h1>
          <Link to='/products'>Continue shopping</Link>
          <div className="cart-page__notice">
            <p>Notice: Items in your cart are not reserved until you pay.</p>
          </div>
        </div>
        <ul className="cart-page__list">
          <CartItem />
        </ul>
      </div>
      <OrderSummary />
    </main>)
}
