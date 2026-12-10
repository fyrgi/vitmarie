import './CartItem.css';
import productImage from '../../assets/products/dress-001.jpg';
export default function CartItem() {
  return (
    <li className="cart-item">
      <div className="cart-item__content">
        <img src={productImage} alt="Product name" />
        <div className="cart-item__info">
          <h2 className="cart-item__name">Product name</h2>
          <p>Size</p>
          <button type="button" className="cart-item__remove">Remove</button>
        </div>
        <div className="cart-item__details">
          <p className="cart-item__price">Price</p>
          <p>Qty 1</p>
        </div>
      </div>
    </li>
  )
}
