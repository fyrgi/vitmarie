import "./Faq.css";

export default function AboutUs() {
  return (
    <section className="faq">
      <div className="faq__content">
        <h2>FAQ</h2>
        <div className="faq__grid">
          <section className="faq__card">
            <h3 className="faq__question">Question 1</h3>
            <div className="faq__info">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className="faq__card">
            <h3 className="faq__question">Question 1</h3>
            <div className="faq__info">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className="faq__card">
            <h3 className="faq__question">Question 1</h3>
            <div className="faq__info">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className="faq__card">
            <h3 className="faq__question">Question 1</h3>
            <div className="faq__info">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className="faq__card">
            <h3 className="faq__question">Question 1</h3>
            <div className="faq__info">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi
                officia autem illum, adipisci alias eos quis nisi sint quibusdam
                temporibus consectetur reprehenderit maxime itaque aut corrupti
                obcaecati in eum voluptate blanditiis tenetur esse!
              </p>
            </div>
          </section>
          <section className="faq__card" id="contact">
            <h3 className="faq__question">Got other questions?</h3>
            <div className="faq__info">
              <form className="faq__form">
                <label className="faq__label">
                  Email
                  <input
                    className="faq__input"
                    type="email"
                    name="email"
                    id="email"
                  />
                </label>
                <label className="faq__label">
                  Name
                  <input
                    className="faq__input"
                    type="text"
                    name="name"
                    id="name"
                  />
                </label>
                <label className="faq__label">
                  Message
                  <textarea
                    className="faq__textarea"
                    name="message"
                    id="message"
                  ></textarea>
                </label>
                <input className="faq__submit" type="submit" value="Send" />
              </form>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
