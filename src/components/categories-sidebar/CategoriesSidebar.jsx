
import styles from "./CategoriesSidebar.module.css";

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "dresses", label: "Dresses" },
  { id: "tops", label: "Tops" },
  { id: "trousers", label: "Trousers" },
  { id: "jackets", label: "Jackets" },
  { id: "skirts", label: "Skirts" },
];

export default function CategoriesSidebar({
  selectedCategory = "all",
  onCategoryChange,
  categoryCounts,
}) {
  return (
    <aside
      className={styles.sidebar}
      aria-label="Product categories"
    >
      <h2 className={styles.title}>Categories</h2>

      <nav aria-label="Filter products by category">
        <ul className={styles.list}>
          {CATEGORIES.map((category) => (
            <li key={category.id}>
              <button
                type="button"
                className={`${styles.button} ${
                  selectedCategory === category.id
                    ? styles.active
                    : ""
                }`}
                aria-pressed={selectedCategory === category.id}
                onClick={() => onCategoryChange?.(category.id)}
              >
                <span>{category.label}</span>

                {categoryCounts?.[category.id] !== undefined && (
                  <span className={styles.count}>
                    {categoryCounts[category.id]}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
