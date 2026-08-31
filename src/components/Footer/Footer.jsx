import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Camera, Globe, Video } from 'lucide-react';
import { contactInfo } from '../../data/content';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-grid">
          
          {/* Clinic Info */}
          <div className="footer-col">
            <Link to="/" className="footer-logo">
              <span className="logo-name">Sakthi</span>
              <span className="logo-desc">Dental Clinic</span>
            </Link>
            <p className="footer-about">
              Experience compassionate, expert-led dental services tailored to your needs, all in a modern and welcoming environment.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Instagram" className="social-icon">
                <Camera size={20} />
              </a>
              <a href="#" aria-label="Facebook" className="social-icon">
                <Globe size={20} />
              </a>
              <a href="#" aria-label="YouTube" className="social-icon">
                <Video size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/treatments">Treatments</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Key Treatments */}
          <div className="footer-col">
            <h4 className="footer-title">Key Treatments</h4>
            <ul className="footer-links">
              <li><Link to="/treatments">Tooth Extraction</Link></li>
              <li><Link to="/treatments">Tooth Filling</Link></li>
              <li><Link to="/treatments">Teeth Cleaning</Link></li>
              <li><Link to="/treatments">Dental Implants</Link></li>
              <li><Link to="/treatments">Root Canal Therapy</Link></li>
              <li><Link to="/treatments">Orthodontic Braces</Link></li>
              <li><Link to="/treatments">Pediatric Dentistry</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-col">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>{contactInfo.address}</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>{contactInfo.phones.join(' / ')}</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
              <li>
                <Clock size={18} className="contact-icon" />
                <span>{contactInfo.timings}</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>&copy; {new Date().getFullYear()} Sakthi Dental Clinic. All rights reserved.</p>
          <div className="bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
