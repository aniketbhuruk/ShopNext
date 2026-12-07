function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div>
        <button className="brand footer-brand" type="button" onClick={() => navigate('home')}>
          <span className="brand-mark">E</span>
          <span>EasyNest</span>
        </button>
        <p>Thoughtful essentials for a happier, calmer home.</p>
      </div>
      <div className="footer-links">
        <button type="button" onClick={() => navigate('products')}>Shop</button>
        <button type="button" onClick={() => navigate('cart')}>Cart</button>
        <button type="button" onClick={() => navigate('login')}>Account</button>
      </div>
      <p className="copyright">© 2026 EasyNest</p>
    </footer>
  )
}

export default Footer
