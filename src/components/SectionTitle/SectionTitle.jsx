import React from 'react';
import './SectionTitle.css';

const SectionTitle = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`section-title ${centered ? 'text-center' : ''}`}>
      {subtitle && <span className="subtitle">{subtitle}</span>}
      <h2>{title}</h2>
      <div className="title-underline"></div>
    </div>
  );
};

export default SectionTitle;
