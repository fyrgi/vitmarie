import "./productcard.css";
import { Link } from "react-router";
import ProductPrice from "../product-price/ProductPrice";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      
      <Link to={`/products/${product.id}`} className="product-card__link"><img
      className="product-card__image"
      src={product.thumbnail}
      alt={product.title}
      loading="lazy"
      /></Link>
      <div className="product-card__details">
        <Link to={`/products/${product.id}`} className="product-card__link">
          <h3 className="product-card__title">{product.title}</h3>
        </Link>
        <ProductPrice
          price={product.price}
          discountPercentage={product.discountPercentage}
          variant="card"
        />
        <button className="product-card__button" type="button" onClick={() => console.log(`Added ${product.title} to cart`)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
