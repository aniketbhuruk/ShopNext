import './App.css';
import Navbar from '../components/Navber';
import Footer from '../components/Footer';
import Home from '../Page/Home';
import Product from '../Page/Product';
import { Routes, Route } from "react-router-dom";
import Cart from '../Page/Cart';
import Login from '../Page/Login';
import Register from '../Page/Register';
import SideEffiect from '../Page/Practice/SideEffect';
import Contact from '../Page/Contact';

function App() {
  return (
    <div>

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Product" element={<Product />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact/>}/>
      </Routes>

    <SideEffiect/>
      <Footer />
    </div>
  )
}


export default App

// BrowserRouter --> Routers --> (mulitple)Router