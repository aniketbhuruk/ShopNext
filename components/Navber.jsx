function Navber({ cartCount, navigate, activeRoute }) {
  const links = [
    ['home', 'Home'],
    ['products', 'Shop'],
  ]

  return (
    <header className="navbar">
      <button className="brand" type="button" onClick={() => navigate('home')}>
        <span className="brand-mark">E</span>
        <span>EasyNest</span>
      </button>
      <nav className="nav-links" aria-label="Primary navigation">
        {links.map(([route, label]) => (
          <button
            key={route}
            type="button"
            className={activeRoute === route ? 'nav-link active' : 'nav-link'}
            onClick={() => navigate(route)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="icon-button" type="button" onClick={() => navigate('login')} aria-label="Login">
          <span aria-hidden="true">♙</span>
        </button>
        <button className="cart-button" type="button" onClick={() => navigate('cart')} aria-label="Cart">
          <span aria-hidden="true">🛒</span>
          <span>Cart</span>
          {cartCount > 0 && <strong>{cartCount}</strong>}
        </button>
      </div>
    </header>
  )
}

export default Navber
