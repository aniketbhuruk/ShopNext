import "./Product.css"
import { useState } from "react";


const products = [
  {
    id: 1,
    name: "Samsung Galaxy M14 5G",
    category: "Electronics",
    price: "12,499",
    originalPrice: "14,999",
    rating: 4.4,
    reviews: 1850,
    discount: "17%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
  },
  {
    id: 2,
    name: "Apple iPhone 15",
    category: "Electronics",
    price: "59,999",
    originalPrice: "69,999",
    rating: 4.8,
    reviews: 3200,
    discount: "14%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600"
  },
  {
    id: 3,
    name: "boAt Rockerz 450",
    category: "Electronics",
    price: "1,599",
    originalPrice: "2,999",
    rating: 4.5,
    reviews: 1200,
    discount: "47%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 4,
    name: "Noise ColorFit Smart Watch",
    category: "Electronics",
    price: "2,499",
    originalPrice: "3,999",
    rating: 4.3,
    reviews: 950,
    discount: "38%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 5,
    name: "Dell Inspiron Laptop",
    category: "Electronics",
    price: "54,999",
    originalPrice: "64,999",
    rating: 4.6,
    reviews: 780,
    discount: "15%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  },
  {
    id: 6,
    name: "Canon DSLR Camera",
    category: "Electronics",
    price: "42,999",
    originalPrice: "49,999",
    rating: 4.7,
    reviews: 650,
    discount: "14%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    id: 7,
    name: "Men's Casual T-Shirt",
    category: "Fashion",
    price: "499",
    originalPrice: "999",
    rating: 4.2,
    reviews: 540,
    discount: "50%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: 8,
    name: "Men's Denim Jacket",
    category: "Fashion",
    price: "1,499",
    originalPrice: "2,499",
    rating: 4.4,
    reviews: 420,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
  },
  {
    id: 9,
    name: "Men's Running Shoes",
    category: "Footwear",
    price: "1,999",
    originalPrice: "3,499",
    rating: 4.5,
    reviews: 890,
    discount: "43%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 10,
    name: "Nike Sports Shoes",
    category: "Footwear",
    price: "3,499",
    originalPrice: "4,999",
    rating: 4.6,
    reviews: 1100,
    discount: "30%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600"
  },
  {
    id: 11,
    name: "Leather Wrist Watch",
    category: "Accessories",
    price: "1,299",
    originalPrice: "2,199",
    rating: 4.3,
    reviews: 670,
    discount: "41%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600"
  },
  {
    id: 12,
    name: "Men's Sunglasses",
    category: "Accessories",
    price: "799",
    originalPrice: "1,499",
    rating: 4.1,
    reviews: 390,
    discount: "47%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  },
  {
    id: 13,
    name: "Travel Backpack",
    category: "Bags",
    price: "1,199",
    originalPrice: "1,999",
    rating: 4.4,
    reviews: 720,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 14,
    name: "Women's Handbag",
    category: "Bags",
    price: "1,899",
    originalPrice: "2,999",
    rating: 4.5,
    reviews: 580,
    discount: "37%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    id: 15,
    name: "Modern Table Lamp",
    category: "Home Decor",
    price: "899",
    originalPrice: "1,499",
    rating: 4.2,
    reviews: 310,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
  },
  {
    id: 16,
    name: "Comfortable Sofa",
    category: "Furniture",
    price: "18,999",
    originalPrice: "24,999",
    rating: 4.6,
    reviews: 450,
    discount: "24%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600"
  },
  {
    id: 17,
    name: "Wireless Bluetooth Speaker",
    category: "Electronics",
    price: "1,799",
    originalPrice: "2,999",
    rating: 4.4,
    reviews: 820,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  },
  {
    id: 18,
    name: "Gaming Controller",
    category: "Gaming",
    price: "2,499",
    originalPrice: "3,499",
    rating: 4.5,
    reviews: 610,
    discount: "29%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600"
  },
  {
    id: 19,
    name: "Ceramic Coffee Mug",
    category: "Kitchen",
    price: "299",
    originalPrice: "499",
    rating: 4.2,
    reviews: 280,
    discount: "40%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"
  },
  {
    id: 20,
    name: "Premium Water Bottle",
    category: "Kitchen",
    price: "499",
    originalPrice: "899",
    rating: 4.3,
    reviews: 350,
    discount: "44%",
    isAvailable: true,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600"
  }
];
function Product() {
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [maxPrice, setMaxPrice] = useState(60000);
  const [selectedRating, setSelectedRating] = useState(0);
  const [availability, setAvailability] = useState("");
  const categoryOptions = [...new Set(products.map((product) => product.category))];
  const clearFilters = () => {
    setSelectedCategory([]);
    setMaxPrice(20000);
    setSelectedRating(0);
    setAvailability("");
  };

  const filteredProducts = products.filter((product) => {
    const price = Number(product.price.replace(/,/g, ""));
    const matchesCategory =
      selectedCategory.length === 0 || selectedCategory.includes(product.category);
    const matchesRating = selectedRating === 0 || product.rating >= selectedRating;
    const matchesAvailability =
      availability === "" ||
      (availability === "in-stock" ? product.isAvailable : !product.isAvailable);

    return matchesCategory && price <= maxPrice && matchesRating && matchesAvailability;
  });

  const toggleCategory = (category) => {
    setSelectedCategory((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  };
  const handleAvailabilityChange = (value) => {
    setAvailability(value);
  };
  const handleRatingChange = (rating) => {
    setSelectedRating(rating);
  };

  return (
    <div>
      <main className="products_page">
        <section className="products-banner">

          <div className="banner-content">

            <h1>  All <span>Products</span> </h1>
            <p> Explore our wide range of top quality products </p>

          </div>

        </section>


        <section className="products-content">
          <aside className="filter-sidebar">
            <div className="filter-title">
              <h3>FILTERS</h3>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory([]);
                  setMaxPrice(60000);
                  setSelectedRating(0);
                  setAvailability("");
                }}
              >
                Clear All
              </button>
            </div>

            <div className="filter-group">
              <h4>Categories</h4>
              {categoryOptions.map((category) => (
                <label key={category}>
                  <input
                    type="checkbox"
                    checked={selectedCategory.includes(category)}
                    onChange={() => toggleCategory(category)} /> {category}
                </label>
              ))}
            </div>

            <div className="filter-group">

              <h4>Price Range</h4>
              <input type="range" min="199" max="20000"
                value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
              />

              <div className="price-range">
                <span>₹199</span>
                <span>₹{maxPrice}</span>
              </div>
            </div>

            <div className="filter-group">

              <h4>Ratings</h4>
              {[5, 4, 3].map((rating) => (
                <label key={rating}>
                  <input
                    type="checkbox"
                    checked={selectedRating === rating}
                    onChange={() =>
                      setSelectedRating((current) => (current === rating ? 0 : rating))
                    }
                  />
                  {"⭐".repeat(rating)}{"☆".repeat(5 - rating)} &amp; above
                </label>
              ))}
            </div>
            <div className="filter-group">
              <h4>Availability</h4>
              <label> <input type="checkbox" checked={availability === "inStock"}
                onChange={() => handleAvailabilityChange("inStock")} /> In Stock
              </label>
              <label> <input type="checkbox" checked={availability === "outOfStock"}
                onChange={() => handleAvailabilityChange("outOfStock")} /> Out of Stock
              </label>

            </div>

          </aside>

          <div className="products-area">
            <div className="products-header">
              <p>
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            <div className="products-grid">

              <div className="products-grid">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <div className="product-card" key={product.id}>
                      <div className="product-image">
                        {product.discount && (
                          <span className="discount-badge">-{product.discount}</span>
                        )}
                        <button className="wishlist-button">♡</button>
                        <img src={product.image} alt={product.name} />
                      </div>
                      <div className="product-info">
                        <small>{product.category}</small>
                        <h3>{product.name}</h3>
                        <div className="rating">
                          ⭐ {product.rating}
                          <span> ({product.reviews})</span>
                        </div>
                        <div className="product-price"> ₹{product.price}
                          <del>₹{product.originalPrice}</del>
                        </div>
                        <button className="add-cart-button">🛒 Add to Cart</button>
                      </div>
                    </div>
                  ))
                ) : (
                <div className="no-products">
                  <h3>No Products Found !</h3>
                  <p>Try changing your filters.</p>
                </div>
  )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Product
