import styles from './CartItem.module.css';
import productImage from '../../assets/products/dress-001.jpg';
export default function CartItem() {
  return (
    <div className={styles.cartItem}>
      <div className={styles.cardContent}>
        <img src={productImage} alt="Product name" />
        <div className={styles.cardCenter}>
          <h3>Product name</h3>
          <p>Size</p>
          <button type="button" className={styles.remove}>Remove</button>
        </div>
        <div className={styles.cardRight}>
          <h3>Price</h3>
          <p>Qty 1</p>
        </div>
      </div>
    </div>
  )
}
