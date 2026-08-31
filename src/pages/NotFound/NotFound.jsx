import React from 'react';
import SEO from '../../components/SEO/SEO';
import Button from '../../components/Button/Button';
import { Stethoscope } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
  return (
    <>
      <SEO title="Page Not Found | Sakthi Dental Clinic" description="The page you are looking for does not exist." />
      
      <div className="not-found-container">
        <div className="not-found-content">
          <div className="not-found-icon">
            <Stethoscope size={64} />
          </div>
          <h1 className="not-found-title">404</h1>
          <h2 className="not-found-subtitle">Page Not Found</h2>
          <p className="not-found-text">
            Oops! It seems like the page you are looking for is missing or has been moved.
          </p>
          <Button variant="primary" to="/">
            Return to Homepage
          </Button>
        </div>
      </div>
    </>
  );
};

export default NotFound;
