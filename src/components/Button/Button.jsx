import React from 'react';
import './Button.css';
import { Link } from 'react-router-dom';

const Button = ({ children, variant = 'primary', to, href, onClick, type = 'button', className = '' }) => {
  const baseClass = `btn btn-${variant} ${className}`;
  
  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {children}
      </Link>
    );
  }
  
  if (href) {
    return (
      <a href={href} className={baseClass} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  
  return (
    <button type={type} className={baseClass} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
