import styles from "./About.module.css";
import Hero from "../../components/about-sections/hero/Hero";
import AboutUs from "../../components/about-sections/about-us/AboutUs";
import Faq from "../../components/about-sections/faq/Faq";
import Contact from "../../components/about-sections/contact/Contact";


export default function About() {
  return (
    <main className={styles.about}>
      <Hero />
      <AboutUs />
      <Faq />
      <Contact />
    </main>
  );
}
