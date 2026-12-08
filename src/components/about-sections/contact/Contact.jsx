import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className={styles.content}>
      <h2>Contact us</h2>
        <form>
          <label>
            Email
            <input type="email" name="email" id="email" />
          </label>
          <label>
            Name
            <input type="text" name="name" id="name" />
          </label>
          <label>
            Message
            <textarea name="message" id="message"></textarea>
          </label>
          <input type="submit" value="Send" />
        </form>
        <div className={styles.info}>
          <h3>Information</h3>
          <ul>
            <li>Address: Loremipsumstreet 4</li>
            <li>etc...</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
