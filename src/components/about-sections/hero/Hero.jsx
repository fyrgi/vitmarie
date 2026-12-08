import styles from "./Hero.module.css";
import heroImage from "../../../assets/about-us/hero-1.webp";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <img src={heroImage} alt="" />
        <div>
          <h1>Hero lorem ipsum</h1>
          <p className={styles.description}>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            Dignissimos tempora unde porro.
          </p>
        </div>
      </div>
    </section>
  );
}
