
import { useMemo, useState } from "react";
import CategoriesSidebar from "../../components/categories-sidebar/CategoriesSidebar";
import ProductCard from "../../components/product/ProductCard";
import { product } from "../../data/products";
import styles from "./Products.module.css";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const allProducts = useMemo(
    () => product.flatMap((group) => group.products),
    [],
  );

  const categoryCounts = useMemo(() => {
    return allProducts.reduce(
      (counts, item) => {
        counts[item.category] = (counts[item.category] || 0) + 1;
        counts.all += 1;
        return counts;
      },
      { all: 0 },
    );
  }, [allProducts]);

  const categories = useMemo(
    () => Object.keys(categoryCounts)
      .filter((category) => category !== "all")
      .sort(),
    [categoryCounts],
  );

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "all";

  const filteredProducts =
    activeCategory === "all"
      ? allProducts
      : allProducts.filter(
          (item) => item.category === activeCategory,
        );

  return (
    <main className={styles.productsPage}>
      <h1 className={styles.heading}>All Products</h1>

      <div className={styles.layout}>
        <CategoriesSidebar
          categories={categories}
          selectedCategory={activeCategory}
          onCategoryChange={setSelectedCategory}
          categoryCounts={categoryCounts}
        />

        <section
          className={styles.productSection}
          aria-label="Product results"
        >
          <div className={styles.resultsHeader}>
            <h2 className={styles.resultsTitle}>
              {activeCategory === "all"
                ? "All Products"
                : activeCategory.charAt(0).toUpperCase() +
                  activeCategory.slice(1)}
            </h2>

            <p className={styles.productCount} aria-live="polite">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className={styles.productGrid}>
              {filteredProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          ) : (
            <p className={styles.emptyMessage}>
              No products found in this category.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
