import Carousel from "../../components/carousel/Carousel";
import ProductCard from "../../components/productcard/ProductCard";
import { product as productGroups } from "../../data/products";
import styles from "./Home.module.css";

export default function Home() {
  const featuredProducts = productGroups
    .flatMap((featuredGroup) => featuredGroup.products)
    .filter((product) => product.tags.includes('featured'))
    .slice(0, 4); // Filter - show 4 of the products with featured tag

  const heroSlides = [
    <div
      key="1"
      style={{
        height: "400px",
        background: "#1e293b",
        color: "white",
        display: "grid",
        placeItems: "center",
      }}
    >
      <h1>Summer Collection 2026</h1>
    </div>,
    <div
      key="2"
      style={{
        height: "400px",
        background: "#0f766e",
        color: "white",
        display: "grid",
        placeItems: "center",
      }}
    >
      <h1>Up to 50% Off</h1>
    </div>,
    <div
      key="3"
      style={{
        height: "400px",
        background: "#4338ca",
        color: "white",
        display: "grid",
        placeItems: "center",
      }}
    >
      <h1>Free Shipping Worldwide</h1>
    </div>,
  ];
  return (
    <main className={styles.page}>
      <Carousel slides={heroSlides} autoPlayInterval={5000} />
      <section
        className={styles.products}
        aria-labelledby="featured-products-heading"
      >
        <h2 id="featured-products-heading">Featured products</h2>
        <div className={styles.grid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
