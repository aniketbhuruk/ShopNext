import { useState } from 'react'
import { products } from '../src/data/products'

function Product({ addToCart }) {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const categories = ['All', ...new Set(products.map((product) => product.category))]
  const visibleProducts = products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="shop-page section">
      <div className="shop-heading">
        <div>
          <span className="eyebrow">Our collection</span>
          <h1>Shop EasyNest</h1>
        </div>
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products"
            aria-label="Search products"
          />
        </label>
      </div>
      <div className="category-list" aria-label="Product categories">
        {categories.map((item) => (
          <button
            type="button"
            key={item}
            className={category === item ? 'category active' : 'category'}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {visibleProducts.length > 0 ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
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
      ) : (
        <div className="empty-state"><h2>No products found</h2><p>Try another search or category.</p></div>
      )}
    </section>
  )
}

export default Product
