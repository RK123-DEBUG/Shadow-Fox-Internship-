import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import './TreatmentCard.css';

const TreatmentCard = ({ treatment, hideLink = false }) => {
  const IconComponent = Icons[treatment.icon] || Icons.Activity;
  
  return (
    <div className="treatment-card">
      <div className="card-icon">
        <IconComponent size={32} strokeWidth={1.5} />
      </div>
      <h3 className="card-title">{treatment.title}</h3>
      <p className="card-desc">{treatment.shortDesc}</p>
      
      {!hideLink && (
        <Link to={`/treatments#${treatment.id}`} className="card-link">
          Read more <Icons.ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
};

export default TreatmentCard;
