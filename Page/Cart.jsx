function Cart({ cart, updateQuantity, navigate }) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <section className="section cart-empty">
        <span className="empty-icon">🛒</span>
        <h1>Your cart is empty</h1>
        <p>Add something lovely to make your space feel complete.</p>
        <button className="primary-button" type="button" onClick={() => navigate('products')}>Start shopping</button>
      </section>
    )
  }

  return (
    <section className="section cart-page">
      <div className="cart-heading"><span className="eyebrow">Your selection</span><h1>Shopping cart</h1></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className={`cart-thumb ${item.color}`}><span>{item.emoji}</span></div>
              <div className="cart-item-info">
                <span>{item.category}</span>
                <h2>{item.name}</h2>
                <strong>₹{item.price.toLocaleString('en-IN')}</strong>
              </div>
              <div className="quantity">
                <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Remove one ${item.name}`}>−</button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Add one ${item.name}`}>+</button>
              </div>
              <button className="remove-button" type="button" onClick={() => updateQuantity(item.id, 0)} aria-label={`Remove ${item.name}`}>×</button>
            </article>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></div>
          <div><span>Shipping</span><strong>{subtotal >= 999 ? 'Free' : '₹99'}</strong></div>
          <hr />
          <div className="total"><span>Total</span><strong>₹{(subtotal + (subtotal >= 999 ? 0 : 99)).toLocaleString('en-IN')}</strong></div>
          <button className="primary-button" type="button">Proceed to checkout</button>
        </aside>
      </div>
    </section>
  )
}

export default Cart
