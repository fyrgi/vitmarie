import styles from "./Hero.module.css"

export default function Hero() {
  return (
    <section>
      <h1>Hero lorem ipsum</h1>
      <p className={styles.description}></p>
    </section>
  );
}
