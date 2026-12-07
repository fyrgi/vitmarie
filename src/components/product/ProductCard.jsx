import "./productcard.css";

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
      <img
        className="product-card__image"
        src={product.thumbnail}
        alt={product.title}
        loading="lazy"
      />
      <div className="product-card__details">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__price">
          {hasDiscount && (
            <del className="product-card__old-price">
              {priceFormatter.format(product.price)}
            </del>
          )}
          <span>{priceFormatter.format(salePrice)}</span>
        </p>
        <button className="product-card__button" type="button">
          Add to Cart
        </button>
      </div>
    </article>
  );
}