import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.contact}>
      <form className={styles.content}>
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
    </section>
  );
}
