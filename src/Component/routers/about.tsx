import './router.css'
import { Link } from 'react-router-dom';



function About(){
   return(
    <>
    <div className="about-container">
        
          

      <div className="about-image">
        <img src="src\images\image-chef.png" alt="About us" />
      </div>

      <div className="about-text">
        <h2>About Us</h2>
        <p>
          Welcome to our Food Shop. We make delicious food with fresh
          ingredients and we deliver it fast to your door.
        </p>
        <p>
          Our goal is to make everybody happy with good food at a good price.
          From burgers to jollof rice, we have something for everyone.
        </p>

      </div>

     </div>

     <div className="slider-container">
        <div className="slider-track">
           
          <div className="slide">
            <img src="src\images\image-eatingjollof.png" alt="Person eating burger" />
            <h3>Delicious Burger</h3>
            <p>unforgettable taste</p>
          </div>

          <div className="slide">
            <img src="src\images\image-eatingsalad.png" alt="Person eating pizza" />
            <h3>Fresh Salad</h3>
            <p>Super Healthy</p>
          </div>

          <div className="slide">
            <img src="src\images\image-eatinggrill.png" alt="Person eating shawarma" />
            <h3>Grilled Chicken</h3>
            <p>he loves the chicken</p>
          </div>

          <div className="slide">
            <img src="src\images\image-eatingegusi.png" alt="Person eating jollof rice" />
            <h3>Egusi Soup</h3>
            <p>he enjoys our tasty soup</p>
          </div>

        
          

          {/* Duplicate again so it will slide continuously without stopping */}
          <div className="slide">
            <img src="src\images\image-eatingjollof.png" alt="Person eating burger" />
            <h3>Delicious Burger</h3>
            <p>unforgettable taste</p>
          </div>

          <div className="slide">
            <img src="src\images\image-eatingsalad.png" alt="Person eating pizza" />
            <h3>Fresh Salad</h3>
            <p>Super Healthy</p>
          </div>

          <div className="slide">
            <img src="src\images\image-eatinggrill.png" alt="Person eating shawarma" />
            <h3>Grilled Chicken</h3>
            <p>he loves the chicken</p>
          </div>

          <div className="slide">
            <img src="src\images\image-eatingegusi.png" alt="Person eating jollof rice" />
            <h3>Egusi Soup</h3>
            <p>he enjoys our tasty soup</p>
          </div>

        </div>
      </div>









      {/* ===== 4. CTA + FOOTER ===== */}
      <section className="cta">
        <div className="cta-left">
          <h2>Why Choose Us?</h2>
          <p>We offer a wide range of food and drinks that are right for you.</p>
          
        </div>
        <img src="src\images\image-burger.png" alt="Burger" />
      </section>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo"><span className="logo-icon light">▲</span><b>ChopLife</b></div>
            <p>ChopLife delivers fresh flavors, bold bites, and unforgettable food moments daily.</p>
          </div>
          <div>
            <b><Link to="/">Home</Link></b> 

              <p><Link to="/about">About</Link></p>
              
             <p></p> <Link to="/contact">Contact</Link>
        

          </div>
          <div>
            <b>Support</b>
            <p>Help</p><p>Contact Us</p>
          </div>
          <div className="footer-right">
            <div className="socials"><span>◎</span><span>X</span><span>◎</span><span>in</span></div>
            <div className="order-row"><button className="btn-yellow">Newsletter</button><button className="circle-btn">↗</button></div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 - All Rights Reserved</span>
          <span>Terms Policy &nbsp;|&nbsp; Privacy Policy</span>
        </div>
      </footer>


    
    </>
    


















   )


}
export default About;