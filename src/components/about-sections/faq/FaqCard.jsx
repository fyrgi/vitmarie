import "./Faq.css";

function FaqCard({ question, answer }) {
  return (
    <section className="faq__card">
      <h3 className="faq__question">{question}</h3>
      <div className="faq__info">
        <p>{answer}</p>
      </div>
    </section>
  );
}

export default FaqCard;
