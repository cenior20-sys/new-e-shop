
import {  Routes, Route } from "react-router-dom";



import Navbar from "./Component/nav";

import Product from "./Component/routers/product";

import Home from "./Component/routers/home";
import Contact from "./Component/routers/contact";
import { CartProvider } from "./context/CartContext";
import CartPage from "./Pages/cartpage";
import CheckoutPage from "./Pages/checkoutpage";
import LoginPage from "./Pages/loginpage";
import AdminPage from "./Pages/adminpage";
import About from "./Component/routers/about";



export default function App() {
  return (
    // Wrap app with cart
    <CartProvider>
        
      <Navbar />
        
        <Routes> 
          
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact/>} /> 
          <Route path="/products" element={<Product />} /> 
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/about" element={<About />} />
          
          
        
          
          
          
        
          
        
          
        
          
          
        </Routes>
         
    </CartProvider>
  );
}