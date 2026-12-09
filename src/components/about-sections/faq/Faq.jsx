import "./Faq.css";

const faqData = [
  {
    question: "What is your service?",
    answer: "Our service provides state-of-the-art solutions for modern digital needs. We focus on quality and innovation."
  },
  {
    question: "How long does delivery take?",
    answer: "Most items are delivered within 5-7 business days, depending on location."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and other secure payment options."
  },
  {
    question: "Can I customize my order?",
    answer: "Yes, we offer customization options for most of our products. Please contact support for details."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for most items, provided they are unused and in original condition."
  }
];

export default function AboutUs() {
  return (
    <section className="faq">
      <div className="faq__content">
        <h2>FAQ</h2>
        <div className="faq__grid">
          {faqData.map((item, index) => (
            <section key={index} className="faq__card">
              <h3 className="faq__question">{item.question}</h3>
              <div className="faq__info">
                <p>{item.answer}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
