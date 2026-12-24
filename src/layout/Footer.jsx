
import React from "react";


const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* First Column */}
        <div className="footer-brand">
          <h2>MegaMart</h2>

          <h4>Contact Us</h4>

          <p>☏ Whats App</p>
          <span>+1 202-918-2132</span>

          <p>☎ Call Us</p>
          <span>+1 202-918-2132</span>

          <h4 className="download-title">Download App</h4>

          <div className="app-buttons">
            <button> App Store</button>
            <button>▶ Google Play</button>
          </div>
        </div>

        {/* Second Column */}
        <div className="footer-links">
          <h4>Most Popular Categories</h4>

          <ul>
            <li>Staples</li>
            <li>Beverages</li>
            <li>Personal Care</li>
            <li>Home Care</li>
            <li>Baby Care</li>
            <li>Vegetables & Fruits</li>
            <li>Snacks & Foods</li>
            <li>Dairy & Bakery</li>
          </ul>
        </div>

        {/* Third Column */}
        <div className="footer-links">
          <h4>Customer Services</h4>

          <ul>
            <li>About Us</li>
            <li>Terms & Conditions</li>
            <li>FAQ</li>
            <li>Privacy Policy</li>
            <li>E-waste Policy</li>
            <li>Cancellation & Return Policy</li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © 2022 All rights reserved. Reliance Retail Ltd.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
