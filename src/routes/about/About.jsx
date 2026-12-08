import styles from "./About.module.css";
import Hero from "../../components/about-sections/hero/Hero";
import AboutUs from "../../components/about-sections/about-us/AboutUs";

export default function About() {
  return (
    <main className={styles.about}>
      <Hero />
      <AboutUs />
      {/* FAQ section */}
      {/* Contact section */}
    </main>
  );
}
