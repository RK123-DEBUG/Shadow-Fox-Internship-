import React from 'react';
import { Quote } from 'lucide-react';
import './TestimonialCard.css';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="testimonial-card">
      <div className="quote-icon">
        <Quote size={32} />
      </div>
      <p className="testimonial-text">{testimonial.text}</p>
      <div className="testimonial-author">
        <span className="author-line"></span>
        <h4 className="author-name">{testimonial.author}</h4>
      </div>
    </div>
  );
};

export default TestimonialCard;
