
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-grid">

          <div className="footer-about">
            <h2>web<span>AI</span></h2>

            <p>
              Transforming ideas into innovative digital
              experiences through technology, creativity
              and intelligent solutions.
            </p>

            <div className="footer-socials">
              <a href="#contact" aria-label="LinkedIn">in</a>
              <a href="#contact" aria-label="Instagram">ig</a>
              <a href="#contact" aria-label="Facebook">fb</a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#why-us">Why Choose Us</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h3>Our Services</h3>
            <a href="#services">Web Development</a>
            <a href="#services">AI Solutions</a>
            <a href="#services">Software Development</a>
            <a href="#services">Digital Transformation</a>
          </div>

          <div className="footer-contact">
            <h3>Get In Touch</h3>
            <p>Have a project in mind?</p>
            <a href="#contact" className="footer-contact-btn">
              Let's Talk ↗
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} webAI Tech Solution.
            All Rights Reserved.
          </p>

          <a href="#home">Back to Top ↑</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
