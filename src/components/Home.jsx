import React from "react";
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.png';

import image1 from "../assets/images/c3.jpg";   
import image2 from "../assets/images/a5.png";

import image3 from "../assets/images/n1.png";   
import image4 from "../assets/images/n2.png";
import image5 from "../assets/images/n3.png";
import image6 from "../assets/images/n4.png";
import image7 from "../assets/images/n5.png";

import image8 from "../assets/images/i1.jpg";
import image9 from "../assets/images/i2.jpg";
import image10 from "../assets/images/i3.jpg";


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



function Home() {


  const products = [
    { img: image3, name: "Luxury Serum", price: "₹899" },
    { img: image4, name: "Face Cream", price: "₹699" },
    { img: image5, name: "Lip stick", price: "₹799" },
    { img: image6, name: "Cleanser", price: "₹599" },
  { img: image7, name: "Moisture", price: "₹699" },
  
  ];

  
const services = [
  {
    img: image8,
    title: "MICRO BLADING",
    desc: "Enhance your natural beauty with our professional facial treatments.",
    btn: "Learn More"
  },
  {
    img: image9,
    title: "BROW SHAPING",
    desc: "Perfectly shaped brows to match your unique face structure.",
    btn: "Learn More"
  },
  {
    img: image10,
    title: "SKIN CARE",
    desc: "Glow with confidence using our advanced skincare services.",
    btn: "Learn More"
  }
];











    
  return (
    <>
    
    
      

      
    <div className="home">

      {/* NAVBAR */}
      <header className="navbar navbar-expand-lg px-4 shadow-sm" style={{ backgroundColor: 'lightpink' }}>
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
            BEAUTY
          </Link>



 <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>




          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Shop</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/Service" className="nav-link text-white">Skincare</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
              </ul>
 <br></br>
              <div className="nav-right">
            
            <button className="buy-btn">Login</button>
          </div>
              </div>
        </div>
      </header>

      





      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Glow like never before!</h1>
          <button className="hero-btn">SHOP NOW</button>
        </div>
        <div className="hero-products">
          <img src={image1} alt="Cosmetic Product" className="hero-product hero-product-1" />
          
          
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.map((item, index) => (
            <div className="product-card" key={index}>
              <img src={item.img} alt={item.name} />
              <h4>{item.name}</h4>
              <p>{item.price}</p>
            </div>
          ))}
        </div>
      </section>



     <section class="py-5 sale-section mb-3">
  <div class="container">
    <div class="row align-items-center">

      
      <div class="col-lg-6 text-center text-lg-start mb-4 mb-lg-0">
        <h1 class="fw-bold display-5">
          Spring Beauty Sale
        </h1>

        <h2 class="fw-semibold mb-3">
          Up to <span class="text-danger">30% Off</span>
        </h2>

        <p class="text-muted mb-4">
          Discover premium skincare, makeup, and beauty essentials 
          designed to enhance your natural glow. Limited-time offers 
          on top beauty collections.
        </p>

       
        <div class="d-flex gap-3 justify-content-center justify-content-lg-start flex-wrap">
          <a href="#" class="btn btn-danger px-4 py-2 rounded-pill fw-semibold">
            Shop Now
          </a>

          <a href="#" class="btn btn-outline-danger px-4 py-2 rounded-pill fw-semibold">
            View Offers
          </a>
        </div>
      </div>

      
      <div class="col-lg-6 text-center">
        <div class="d-flex justify-content-center align-items-end gap-2 flex-wrap">

          <img src={image2}
               class="img-fluid product-img"/>
        </div>
      </div>

    </div>
  </div>
</section>
 </div>
  
      










    <section className="services">
      <div className="service-container">
        {services.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.title} />
            <div className="card-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button>{item.btn}</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  








    <footer className="footer">

      

      <div className="footer-content">

        {/* Brand */}
        <div className="footer-box">
          <h2>Beauty</h2>
          <p>Luxury beauty services to make you shine every day.</p>
        </div>

        {/* Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Services</li>
            <li>Shop</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Contact</h3>
          <p>Email: beautyglow@.com</p>
          <p>Phone: +91 9842365882</p>
        </div>

        {/* Subscribe */}
        <div className="footer-box subscribe">
          <h3>Join Us </h3>
          <div className="subscribe-box">
            <input type="email" placeholder="Your Email" />
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 BeautyGlow. All rights reserved.</p>
      </div>

    </footer>
  









      

    


    </>
  );
};

export default Home;