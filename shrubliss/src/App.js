import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home.jsx';
import Products from './pages/Product.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import LoginModal from './components/LoginModal';
import RegisterModal from './components/RegisterModal';
import './App.css';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const handleShowLogin = () => setShowLogin(true);
    const handleShowRegister = () => setShowRegister(true);

    window.addEventListener('show-login', handleShowLogin);
    window.addEventListener('show-register', handleShowRegister);

    return () => {
      window.removeEventListener('show-login', handleShowLogin);
      window.removeEventListener('show-register', handleShowRegister);
    };
  }, []);

  return (
    <Router>
      {/* Header component */}
      <Header />

      {/* Modals */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} />}

      {/* Routing for different pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer component */}
      <Footer />
    </Router>
  );
}

export default App;
