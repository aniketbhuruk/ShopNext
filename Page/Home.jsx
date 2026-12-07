import { products } from '../src/data/products'

function Home({ navigate, addToCart }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">New season collection</span>
          <h1>Make every room feel like home.</h1>
          <p>Discover warm, useful pieces chosen to bring comfort and style into everyday life.</p>
          <button className="primary-button" type="button" onClick={() => navigate('products')}>
            Shop the collection <span>→</span>
          </button>
        </div>
        <div className="hero-art" aria-label="Warm modern living room">
          <div className="sun" />
          <div className="art-plant"><span /></div>
          <div className="art-sofa"><i /><b /></div>
          <div className="art-table" />
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Easy favorites</span>
            <h2>Popular this week</h2>
          </div>
          <button className="text-button" type="button" onClick={() => navigate('products')}>View all →</button>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <article className="product-card" key={product.id}>
              <div className={`product-image ${product.color}`}><span>{product.emoji}</span></div>
              <div className="product-info">
                <div>
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                </div>
                <strong>₹{product.price.toLocaleString('en-IN')}</strong>
              </div>
              <button className="add-button" type="button" onClick={() => addToCart(product)}>
                Add to cart
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="promise">
        <div><strong>30-day</strong><span>Easy returns</span></div>
        <div><strong>Free shipping</strong><span>On orders over ₹999</span></div>
        <div><strong>Secure checkout</strong><span>Safe and protected</span></div>
      </section>
    </>
  )
}

export default Home
