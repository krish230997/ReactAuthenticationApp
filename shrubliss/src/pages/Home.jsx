import React, { useState } from 'react';
import './Home.css';
import LoginModal from '../components/LoginModal';  // Importing the LoginModal
import RegisterModal from '../components/RegisterModal';

function Home() {
  // const [isModalOpen, setIsModalOpen] = useState(true);  // state to track if modal should be shown

  // const handleCloseModal = () => {
  //   setIsModalOpen(false);  // close modal when user clicks on submit
  // };

  return (
    <div className="home">
      {/* Show Login Modal if isModalOpen is true
      {isModalOpen && <RegisterModal onClose={handleCloseModal} />}  */}

      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Shrubliss 🍫</h1>
          <p>Pure Elegance, Perfectly Handcrafted, and Customized.</p>
        </div>
        <img
          src="https://media.istockphoto.com/id/1276645382/photo/chocolate-assortment-background-top-view-of-different-kinds-of-chocolate.jpg?s=612x612&w=0&k=20&c=VSi2enumIt0aHCKTu4_yzvAFIm7DFGdNXZii0mj9iYs="
          alt="Chocolate Banner"
          className="hero-image"
        />
      </header>

      {/* About Us Section */}
      <section className="about-us">
        <h2>About Us</h2>
        <p>
          Shrubliss is a premium chocolate brand offering handcrafted, organic, and luxurious chocolates. We take pride in using the finest ingredients, ensuring that every bite is a gourmet experience.
        </p>
        <div className="about-cards">
          <div className="about-card">
            <h3>Our Mission</h3>
            <p>To create a memorable chocolate experience that adds richness to every special moment.</p>
          </div>
          <div className="about-card">
            <h3>Why Shrubliss?</h3>
            <p>We use only the purest ingredients—no preservatives, artificial flavors, or shortcuts. Quality is our promise.</p>
          </div>
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="popular-products">
        <h2>Our Bestsellers</h2>
        <div className="product-cards">
          <div className="product-card">
            <img
              src="https://th.bing.com/th/id/OIP.lGM3mCrxwnG5tzSyF9dD5gHaFj?w=288&h=216&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2"
              alt="Dark Chocolate"
              className="product-image"
            />
            <h3>Dark Chocolate Truffle</h3>
            
            
          </div>
          <div className="product-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdKlQcNjOHZgy1XhmgRYIV0uQ_QjeHl2srDMm_-yRBWpVwkI9bFw&s=10&ec=72940545"
              alt="Milk Chocolate"
              className="product-image"
            />
            <h3>Milk Chocolate Heaven</h3>
            
            
          </div>
          <div className="product-card">
            <img
              src="https://th.bing.com/th/id/OIP.8O4vYHSGpEj9OPh8dWUKcwHaEH?w=292&h=184&c=7&r=0&o=5&dpr=1.5&pid=1.7"
              alt="Black Current"
              className="product-image"
            />
            <h3>Black Current</h3>
            
            
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>"Absolutely divine! The richness of the dark chocolate is out of this world!"</p>
            <p>- John Doe</p>
          </div>
          <div className="testimonial-card">
            <p>"The milk chocolate is so smooth, every bite is heavenly. I can't stop buying it!"</p>
            <p>- Jane Smith</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
