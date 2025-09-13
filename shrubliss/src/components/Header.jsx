import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.reload(); // Refresh to re-render header
  };

  const handleLoginClick = () => {
    window.dispatchEvent(new CustomEvent('show-login'));
  };

  const handleRegisterClick = () => {
    window.dispatchEvent(new CustomEvent('show-register'));
  };

  return (
    <header>
      <div className="logo-container">
        <Link to="/" className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Three_Bars_%281%29.jpg/330px-Three_Bars_%281%29.jpg"
            alt="Shrubliss Logo"
            className="logo-img"
          />
          <h1>Shrubliss</h1>
        </Link>
      </div>

      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>

          {/* Right Side: Login/Register or User Info */}
         
            {!user ? (
              <>
              <li>  <button style={{padding:"10px",color:"white",background:"green"}} onClick={handleLoginClick} className="auth-btn">Login</button></li>
              <li>  <button style={{padding:"10px",color:"white",background:"green"}} onClick={handleRegisterClick} className="auth-btn">Register</button></li>
              </>
            ) : (
              <>
              <li><Link to="/products">Products</Link></li>
               <li> <span className="welcome-msg">Welcome, {user.name}</span></li>
               <li> <button style={{padding:"10px",}} onClick={handleLogout} className="auth-btn">Logout</button></li>
              </>
            )}
         
        </ul>
      </nav>
    </header>
  );
};

export default Header;
