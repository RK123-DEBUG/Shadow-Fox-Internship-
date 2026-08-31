import React from 'react';
import { UserCircle2 } from 'lucide-react';
import './DoctorCard.css';

const DoctorCard = ({ doctor }) => {
  return (
    <div className="doctor-card">
      <div className="doctor-image-placeholder">
        <UserCircle2 size={80} strokeWidth={1} />
      </div>
      <div className="doctor-info">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-role">{doctor.role}</p>
      </div>
    </div>
  );
};

export default DoctorCard;
