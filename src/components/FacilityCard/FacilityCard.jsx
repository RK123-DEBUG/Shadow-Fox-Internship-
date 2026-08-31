import React from 'react';
import * as Icons from 'lucide-react';
import './FacilityCard.css';

const FacilityCard = ({ facility }) => {
  const IconComponent = Icons[facility.icon] || Icons.CheckCircle;
  
  return (
    <div className="facility-card">
      <div className="facility-icon">
        <IconComponent size={24} />
      </div>
      <h4 className="facility-title">{facility.title}</h4>
    </div>
  );
};

export default FacilityCard;
