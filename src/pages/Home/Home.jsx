import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO/SEO';
import Button from '../../components/Button/Button';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import TreatmentCard from '../../components/TreatmentCard/TreatmentCard';
import TestimonialCard from '../../components/TestimonialCard/TestimonialCard';
import FacilityCard from '../../components/FacilityCard/FacilityCard';
import { PhoneCall } from 'lucide-react';
import { whyChooseUs } from '../../data/content';
import { treatments, homeFeaturedTreatments } from '../../data/treatments';
import { testimonials } from '../../data/testimonials';
import { facilities } from '../../data/facilities';
import * as Icons from 'lucide-react';
import './Home.css';

const Home = () => {
  const featured = treatments.filter(t => homeFeaturedTreatments.includes(t.id));

  return (
    <>
      <SEO 
        title="Sakthi Dental Clinic | Specialized Dental Care in Hosur" 
        description="Experience compassionate, expert-led dental services tailored to your needs, all in a modern and welcoming environment at Sakthi Dental Clinic, Hosur." 
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content animate-fade-in">
            <h1 className="hero-title">
              Specialized Dental Care for Women, Children & Families
            </h1>
            <p className="hero-subtitle">
              Experience compassionate, expert-led dental services tailored to your needs, all in a modern and welcoming environment.
            </p>
            <div className="hero-cta-group">
              <Button variant="primary" onClick={() => alert("Appointment booking system integration coming soon!")}>
                Fix an Appointment
              </Button>
              <Button variant="outline" href="tel:+919862890897">
                Emergency Dental Support
              </Button>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div className="hero-image-shape"></div>
            {/* Using a solid colored div as a placeholder, keeping it clean */}
            <div className="hero-image-placeholder">
              <span className="hero-tooth-icon">
                <Icons.Smile size={100} strokeWidth={1} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <div className="trust-banner">
        <div className="container trust-container">
          <div className="trust-content">
            <h3>You are always in safe hands.</h3>
            <p>We are ready to help, anytime.</p>
          </div>
          <Button variant="accent" onClick={() => alert("Appointment booking system integration coming soon!")}>
            <PhoneCall size={18} style={{ marginRight: '8px' }} />
            Book Consultation
          </Button>
        </div>
      </div>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <SectionTitle title="Why Choose Sakthi Dental Clinic?" centered={true} />
          <div className="grid grid-cols-4">
            {whyChooseUs.map((item, index) => {
              const IconComp = Icons[item.icon] || Icons.CheckCircle;
              return (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    <IconComp size={28} />
                  </div>
                  <h4 className="feature-title">{item.title}</h4>
                  <p className="feature-desc">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Treatments */}
      <section className="section section-bg-light">
        <div className="container">
          <SectionTitle title="Explore Our Services" centered={true} />
          <div className="grid grid-cols-3">
            {featured.map(treatment => (
              <TreatmentCard key={treatment.id} treatment={treatment} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Button variant="primary" to="/treatments">
              View Full List of Treatments
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <SectionTitle title="What Our Patients Say" centered={true} />
          <div className="grid grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section section-bg-light">
        <div className="container">
          <SectionTitle title="Clinic Facilities" centered={true} />
          <div className="facilities-grid">
            {facilities.map((facility, index) => (
              <FacilityCard key={index} facility={facility} />
            ))}
          </div>
        </div>
      </section>

      {/* Home CTA */}
      <section className="section cta-section">
        <div className="container text-center">
          <h2>Ready to take care of your smile?</h2>
          <p className="cta-subtitle">Schedule a consultation with our experienced team today.</p>
          <Button variant="primary" onClick={() => alert("Appointment booking system integration coming soon!")} className="large-btn">
            Fix an Appointment
          </Button>
        </div>
      </section>
    </>
  );
};

export default Home;
