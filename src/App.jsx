import './App.css';
import Navbar from '../components/Navber';
import Footer from '../components/Footer';
import Home from '../Page/Home';
import Product from '../Page/Product';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
      </Routes>


      <Footer />
    </div>
  )
}


export default App

// BrowserRouter --> Routers --> (mulitple)Router