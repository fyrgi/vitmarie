import './OrderSummary.css';
export default function OrderSummary() {
  return (
    <section className="order-summary">
      <h2>Order summary</h2>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>Amount</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>Amount</dd>
        </div>
        <div className="order-summary__total">
          <dt>Total</dt>
          <dd>Total amount</dd>
        </div>
      </dl>
      <button type="button" className="order-summary__checkout">Checkout</button>
    </section>
  )
}
