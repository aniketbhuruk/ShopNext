import { useEffect, useMemo, useState } from 'react'
import './App.css'
import Navber from '../components/Navber'
import Footer from '../components/Footer'
import Home from '../Page/Home'
import Product from '../Page/Product'
import Cart from '../Page/Cart'
import Login from '../Page/Login'
import Register from '../Page/Register'

const pages = {
  home: Home,
  products: Product,
  cart: Cart,
  login: Login,
  register: Register,
}

function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || 'home')
  const [cart, setCart] = useState([])

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (nextRoute) => {
    window.location.hash = nextRoute
  }

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
  }

  const updateQuantity = (id, quantity) => {
    setCart((current) =>
      quantity <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) => (item.id === id ? { ...item, quantity } : item)),
    )
  }

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  )
  const Page = pages[route] || Home

  return (
    <div className="app-shell">
      <Navber cartCount={cartCount} navigate={navigate} activeRoute={route} />
      <main>
        <Page
          navigate={navigate}
          addToCart={addToCart}
          cart={cart}
          updateQuantity={updateQuantity}
        />
      </main>
      <Footer navigate={navigate} />
    </div>
  )
}

export default App
