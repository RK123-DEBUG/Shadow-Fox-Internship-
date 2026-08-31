import React, { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Button from '../../components/Button/Button';
import { contactInfo } from '../../data/content';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
        
        // Reset success message after 5 seconds
        setTimeout(() => setSubmitSuccess(false), 5000);
      }, 1000);
    }
  };

  return (
    <>
      <SEO 
        title="Contact Sakthi Dental Clinic | Hosur" 
        description="Get in touch with Sakthi Dental Clinic. We are located in Hosur and ready to help you with all your dental needs." 
      />

      <div className="page-header">
        <div className="container text-center">
          <h1>Contact Us</h1>
          <p>We are here to help you</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Form */}
            <div className="contact-form-container">
              <SectionTitle title="We would love to hear from you" />
              
              {submitSuccess ? (
                <div className="success-message">
                  <h3>Thank you for reaching out!</h3>
                  <p>Your message has been sent successfully. Our team will get back to you shortly.</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange}
                      className={errors.name ? 'error' : ''}
                      placeholder="Your full name"
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange}
                      className={errors.email ? 'error' : ''}
                      placeholder="Your email address"
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange}
                      className={errors.phone ? 'error' : ''}
                      placeholder="Your phone number"
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Your Message (Optional)</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows="5" 
                      value={formData.message} 
                      onChange={handleChange}
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>

                  <Button type="submit" variant="primary" className="submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="contact-info-container">
              <SectionTitle title="Reach us" />
              
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-icon">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4>Address</h4>
                    <p>{contactInfo.address}</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4>Phone</h4>
                    {contactInfo.phones.map((phone, index) => (
                      <p key={index} style={{ marginBottom: 0 }}>
                        <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="info-card highlight">
                  <div className="info-icon">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4>Timings</h4>
                    <p className="timings-text">{contactInfo.timings}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section (Optional placeholder) */}
      <section className="map-section">
        <div className="map-placeholder">
          <p>Interactive Map of Hosur Location</p>
        </div>
      </section>
    </>
  );
};

export default Contact;
