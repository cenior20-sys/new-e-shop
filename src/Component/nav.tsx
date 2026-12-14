
import { Link } from "react-router-dom";
import { useState } from "react";

import { FaShoppingCart,FaBars,FaTimes } from "react-icons/fa";

import { useCart } from "../context/CartContext";

import "./nav.css";

function Navbar() {
  // Get cart
  const { cart } = useCart();
  // Count total items
  const total = cart.reduce((sum, item) => sum + item.qty, 0);

  
   const [isOpen, setIsOpen] = useState(false);
  
  return (

       

    <>
      <nav className="navbar">
        


        
          <div className="logo">
            <span className="logo-icon">C</span>
            <b>Chop Life</b>
          </div>
          <nav className="nav-links">
              
             <Link to="/">Home</Link>

              <Link to="/about">About</Link>
              
              <Link to="/contact">Contact</Link>
          
              
              <Link to="/login">Login</Link>

              <Link to="/products">Products</Link>

              <Link to="/cart">
              <FaShoppingCart size={22} />
              <span className="cart-count">{total}</span>
             </Link>

              {/* <Link to="/cart" className="cart-link"><FaShoppingCart size={22} /><span className="cart-count">{total}</span></Link> */}
          </nav>
          {/* <div className="nav-actions">
            <button className="icon-btn">⌕</button>
            <button className="btn-light">Sign up</button>
            <button className="btn-yellow">Login</button>
          </div> */}
        



        
      

    
     

        <div className="nav-right">
         
          {/* NA THIS DIV BE THE FIX - Hamburger dey for its own div */}
           <div className="hamburger-wrap">
            <button className="hamburger" onClick={() => setIsOpen(true)}>
              <FaBars size={24} />
            </button>
          </div>
        </div>
      
      </nav>

      
       {isOpen && <div className="overlay" onClick={() => setIsOpen(false)} />} 

      
       <div className={isOpen ? "sidebar open" : "sidebar"}>
        <div className="sidebar-top">
          <h2>Menu</h2>
          <button onClick={(e) =>{e.stopPropagation(); setIsOpen(false);}}>
            <FaTimes size={24} />
          </button>
        </div>

        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>

        <Link to="/about">About</Link>
              
        <Link to="/contact">Contact</Link>
          
              
        <Link to="/login">Login</Link>

        <Link to="/products">Products</Link>

        <Link to="/cart">
        <FaShoppingCart size={22} />
        <span className="cart-count">{total}</span>
        </Link>
        <Link to="/checkout" onClick={() => setIsOpen(false)}>Checkout</Link>
      </div>
     


    
    </>
    
  );
}
export default Navbar;