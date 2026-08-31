import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../../components/SEO/SEO';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import TreatmentCard from '../../components/TreatmentCard/TreatmentCard';
import Button from '../../components/Button/Button';
import { treatments } from '../../data/treatments';
import { PhoneCall } from 'lucide-react';
import * as Icons from 'lucide-react';
import './Treatments.css';

const Treatments = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Add a slight delay to ensure layout is complete before scrolling
        setTimeout(() => {
          const headerOffset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <>
      <SEO 
        title="Dental Treatments in Hosur | Sakthi Dental Clinic" 
        description="Comprehensive dental treatments including LASER dentistry, implants, root canals, and braces. Expert care for you and your family." 
      />

      <div className="page-header">
        <div className="container text-center">
          <h1>Our Treatments</h1>
          <p>Comprehensive Dental Care Solutions</p>
        </div>
      </div>

      {/* Directory Grid */}
      <section className="section section-bg-light">
        <div className="container">
          <SectionTitle title="Treatment Directory" centered={true} />
          <div className="grid grid-cols-4 directory-grid">
            {treatments.map(t => (
              <a key={`dir-${t.id}`} href={`#${t.id}`} className="directory-link">
                {t.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Treatments List */}
      <section className="section">
        <div className="container">
          <div className="treatments-list">
            {treatments.map((treatment, index) => {
              const IconComponent = Icons[treatment.icon] || Icons.Activity;
              const isEven = index % 2 === 0;
              
              return (
                <div key={treatment.id} id={treatment.id} className={`treatment-detail-row ${!isEven ? 'row-reverse' : ''}`}>
                  <div className="treatment-detail-content">
                    <div className="treatment-icon-wrapper">
                      <IconComponent size={40} />
                    </div>
                    <h2>{treatment.title}</h2>
                    <div className="title-underline" style={{ margin: 'var(--space-sm) 0 var(--space-lg)' }}></div>
                    <p className="treatment-long-desc">{treatment.description}</p>
                    <Button variant="outline" onClick={() => alert("Appointment booking system integration coming soon!")}>
                      Book this treatment
                    </Button>
                  </div>
                  <div className="treatment-detail-image">
                    {/* Placeholder for actual treatment images */}
                    <div className="image-placeholder">
                      <IconComponent size={80} strokeWidth={1} color="var(--primary-color)" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container text-center">
          <h2>Need help choosing the right treatment?</h2>
          <p className="cta-subtitle">Our experts will evaluate your oral health and recommend the best plan.</p>
          <Button variant="primary" onClick={() => alert("Appointment booking system integration coming soon!")} className="large-btn">
            <PhoneCall size={18} style={{ marginRight: '8px' }} />
            Schedule a Consultation
          </Button>
        </div>
      </section>
    </>
  );
};

export default Treatments;
