import { useEffect, useState } from 'react';
import './home.css'
import { Link } from 'react-router-dom';

const slides = [
  {
    image:"./src/images/image-eatingsalad.png",
    title:"Deliciously Curated Foods for Every Diet and Lifestyle",
    text:"Choose meals that suit your health needs, dietary preferences, and allergy concerns making everyday eating simple.",
  },
  {
    image:"./src/images/image-eatinggrill.png",
    title:"!riela Nri",
    text:"Make sure you order from us today, hunger is not an option.",
  },
  {
    image:"./src/images/image-drinks.png",
    title:"Cocktails",
    text:"Choose from our variety of cocktails, we promise a fresh taste and wonderful experience"
  }








]




function Home() {
  const[current,setCurrent]= useState(0);
  useEffect(()=>{
    const timer = setInterval(()=>{
    setCurrent((prev)=>(prev+1)% slides.length);
  },4000);

  return()=> clearInterval(timer);
 },[]);

 const slide = slides[current];
 

  return (
    <div className="page">

      {/* ===== 1. NAVBAR + HERO ===== */}
     
      <section className="hero">
        <div className="hero-left" key={current}>
          <span className="pill">◉ Tasty Living</span>
          <h1>{slide.title}</h1>
          <p>{slide.text}</p>
          <div className="order-row">
            <button className="btn-yellow">Order Now</button>
          </div>
        </div>
        <div className="hero-right">
          <img key={current}src={slide.image}alt="" />
        </div>
      </section>

      <section className="brands">
        <div className="brand-card">
          <img src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80" alt="Fresh Bite" />
          <h3>Fresh Bite Co.</h3>
          <p>Fresh flavors, fast, always satisfying.</p>
        </div>
        <div className="brand-card">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80" alt="Tasty Table" />
          <h3>Tasty Table Co.</h3>
          <p>Fresh flavors for every craving.</p>
        </div>
        <div className="brand-card">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80" alt="Flavor Feast" />
          <h3>Flavor Feast Co.</h3>
          <p>Savor bold flavors, crafted with care.</p>
        </div>
      </section>

      {/* ===== 2. SLOW COOKER + SHOP BY CATEGORY ===== */}
      <section className="section">
        <h2 className="center">Main Meals</h2>
        <div className="two-grid">
          <div className="food-card">
            <img src="src\images\images-egusi.png" alt="" />
            <div className="card-bottom">
              <div><span>Egusi Soup</span><b>₦3,500</b></div>
              <button className="circle-btn">↗</button>
            </div>
          </div>
          <div className="food-card">
            <img src="src\images\image-rice3.png" alt="" />
            <div className="card-bottom">
              <div><span>Jollof Rice</span><b>₦5,000</b></div>
              <button className="circle-btn">↗</button>
            </div>
          </div>
        </div>
        <div className="arrows">
          <button className="arrow-btn">←</button>
          <button className="arrow-btn active">→</button>
        </div>
      </section>

      <section className="section">
        <h2 className="center">Shop By Category</h2>
        <div className="tabs">
          {/* {["All", "Aisles", "Lifestyle Diets", "Health Diets", "Medicine Sync"].map((tab) => (
            <button key={tab} className={activeTab === tab ? "tab active" : "tab"} onClick={() => setActiveTab(tab)}>{tab}</button>
          ))} */}
        </div>
        <div className="category-grid">
          <div className="cat-large">
            <img src="src\images\image-pastries.png" alt="Burger and fries" />
          </div>
          <div className="cat-large">
            <img src="src\images\image-drinks.png" alt="Burger" />
          </div>
          <div className="cat-small-wrap">
            <div className="cat-small">
              <img src="src\images\image-dough.png" alt="Fried chicken" />
            </div>
            <div className="cat-small overlay-box">
              <img src="src\images\image-pizza.png" alt="Pizza" />
              <span className="big-60">60+</span>
            </div>
          </div>
        </div>
      </section>

      <section>
         
 















      </section>




      {/* ===== 3. FEATURED FOODS ===== */}
      <section className="section">
        <h2 className="center">Pastries and Drinks</h2>
        <div className="featured-grid">
          <div className="featured-card tall">
            <img src="src\images\image-burger.png" alt="Toast Topper" />
            <div className="card-bottom"><span>Burger</span><button className="circle-btn">↗</button></div>
          </div>
          <div className="featured-card">
            <img src="src\images\image-cake.png" alt="Snack Stack" />
            <div className="card-bottom"><span>Cake</span><button className="circle-btn">↗</button></div>
          </div>
          <div className="featured-card">
            <img src="src\images\image-drinks.png" alt="Veggie Mix" />
            <div className="card-bottom"><span>Cocktails</span><button className="circle-btn">↗</button></div>
          </div>
          <div className="featured-card tall">
            <img src="src\images\image-chivita.png" alt="Wrap Roll" />
            <div className="card-bottom"><span>Chivita</span><button className="circle-btn">↗</button></div>
          </div>
        </div>
      </section>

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
              
             <p><Link to="/contact">Contact</Link></p> 
          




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

    </div>
  );
}

export default Home;