import React, { useState } from 'react';
import SEO from '../../components/SEO/SEO';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import FAQItem from '../../components/FAQItem/FAQItem';
import Button from '../../components/Button/Button';
import { faqs } from '../../data/faqs';
import { MessageCircleQuestion } from 'lucide-react';
import './FAQs.css';

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <>
      <SEO 
        title="Dental FAQs | Sakthi Dental Clinic" 
        description="Find answers to common questions about dental care, treatments, and oral hygiene at Sakthi Dental Clinic." 
      />

      <div className="page-header">
        <div className="container text-center">
          <h1>Frequently Asked Questions</h1>
          <p>Common questions about dental care</p>
        </div>
      </div>

      <section className="section section-bg-light">
        <div className="container">
          <div className="faq-layout">
            
            {/* Sidebar / Info */}
            <div className="faq-sidebar">
              <div className="faq-info-card animate-fade-in">
                <div className="faq-info-icon">
                  <MessageCircleQuestion size={48} />
                </div>
                <h3>Have more questions?</h3>
                <p>If you couldn't find the answer to your question, feel free to reach out to our clinic directly.</p>
                <Button variant="primary" to="/contact" className="full-width">
                  Contact Us
                </Button>
              </div>
            </div>

            {/* Accordion List */}
            <div className="faq-list">
              <SectionTitle title="General Dental FAQs" />
              <div className="accordion">
                {faqs.map((faq, index) => (
                  <FAQItem 
                    key={index}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openIndex === index}
                    onClick={() => toggleFAQ(index)}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default FAQs;
