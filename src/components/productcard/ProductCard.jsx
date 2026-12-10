import "./productcard.css";
import { Link } from "react-router";

const priceFormatter = new Intl.NumberFormat("sv-SE", {
  style: "currency",
  currency: "SEK",
});

export default function ProductCard({ product }) {
  const hasDiscount = product.discountPercentage > 0;
  const salePrice = hasDiscount
    ? product.price * (1 - product.discountPercentage / 100)
    : product.price;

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
        <p className="product-card__price">
          {hasDiscount && (
            <del className="product-card__old-price">
              {priceFormatter.format(product.price)}
            </del>
          )}
          <span>{priceFormatter.format(salePrice)}</span>
        </p>
        <button className="product-card__button" type="button" onClick={() => console.log(`Added ${product.title} to cart`)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
