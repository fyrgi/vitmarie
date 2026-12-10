import { useContext } from 'react';
import { CartContext } from './CartContext';
import './AddToCart.css';

export default function AddToCart({ productId }) {
  function  clickHandler(id) {    
    console.log(`Product with id ${id} was added to the cart`);  
  }

  return (
    <button className="add-to-cart" type="button" onClick={() => clickHandler(productId)}>
      Add to Cart
    </button>
  )
}
