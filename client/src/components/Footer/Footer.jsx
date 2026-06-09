import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Camera, Globe, MessageSquare, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* About column */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo">
            <Dumbbell className="logo-icon" />
            <span>IRON<span>TEMPLE</span></span>
          </Link>
          <p className="brand-desc">
            Push your limits, achieve your goals, and unlock your true potential in our state-of-the-art facility. Join our community of iron lifters and fitness enthusiasts.
          </p>
          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><Camera size={20} /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><Globe size={20} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><MessageSquare size={20} /></a>
          </div>
        </div>

        {/* Links column */}
        <div className="footer-col links-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/programs">Our Programs</Link></li>
            <li><Link to="/trainers">Meet Trainers</Link></li>
            <li><Link to="/pricing">Pricing Plans</Link></li>
            <li><Link to="/contact">Contact Support</Link></li>
          </ul>
        </div>

        {/* Timings column */}
        <div className="footer-col timing-col">
          <h3>Opening Hours</h3>
          <ul className="timing-list">
            <li><span>Monday - Friday:</span> <span>5:00 AM - 10:00 PM</span></li>
            <li><span>Saturday:</span> <span>6:00 AM - 8:00 PM</span></li>
            <li><span>Sunday:</span> <span>8:00 AM - 4:00 PM</span></li>
            <li className="holiday-note">*Closed on National Holidays</li>
          </ul>
        </div>

        {/* Contact column */}
        <div className="footer-col contact-col">
          <h3>Get In Touch</h3>
          <ul className="contact-list">
            <li>
              <MapPin className="contact-icon" size={18} />
              <span>60/3 1st and 2nd floor, Opposite haldighati, Pratap nagar, Jaipur-302033, Rajasthan</span>
            </li>
            <li>
              <Phone className="contact-icon" size={18} />
              <span>+91 92575 70348</span>
            </li>
            <li>
              <Mail className="contact-icon" size={18} />
              <span>aditya.sharma13804@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} Iron Temple Fitness. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
