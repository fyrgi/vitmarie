import styles from "./Faq.module.css";

export default function AboutUs() {
  return (
    <section className={styles.faq}>
      <div className={styles.content}>
        <h2>FAQ</h2>
        <div className={styles.grid}>
          <section className={styles.card}>
            <h3 className={styles.question}>Question 1</h3>
            <div className={styles.info}>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className={styles.card}>
            <h3 className={styles.question}>Question 1</h3>
            <div className={styles.info}>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className={styles.card}>
            <h3 className={styles.question}>Question 1</h3>
            <div className={styles.info}>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className={styles.card}>
            <h3 className={styles.question}>Question 1</h3>
            <div className={styles.info}>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className={styles.card}>
            <h3 className={styles.question}>Question 1</h3>
            <div className={styles.info}>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className={styles.card} id="contact">
            <h3 className={styles.question}>Got other questions?</h3>
            <div className={styles.info}>
              <form className={styles.form}>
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
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
