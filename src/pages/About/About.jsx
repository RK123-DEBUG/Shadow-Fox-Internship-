import React from 'react';
import SEO from '../../components/SEO/SEO';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import DoctorCard from '../../components/DoctorCard/DoctorCard';
import { doctors } from '../../data/doctors';
import { UserCircle2, Target, Heart } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <>
      <SEO 
        title="About Sakthi Dental Clinic | Our Doctors & Mission" 
        description="Learn about Dr. Anupriya, our mission to redefine oral healthcare, and meet our team of expert doctors at Sakthi Dental Clinic, Hosur." 
      />

      {/* Page Header */}
      <div className="page-header">
        <div className="container text-center">
          <h1>About Us</h1>
          <p>Your Trusted Partner in Dental Care</p>
        </div>
      </div>

      {/* Dr. Anupriya Profile */}
      <section className="section">
        <div className="container">
          <div className="profile-grid">
            <div className="profile-image-container animate-fade-in">
              <div className="profile-placeholder">
                <UserCircle2 size={120} strokeWidth={1} color="var(--primary-color)" />
              </div>
            </div>
            <div className="profile-content">
              <SectionTitle title="Get to Know Dr. Anupriya" subtitle="Your Trusted Partner in Dental Care" />
              
              <div className="prose">
                <p>
                  Dr. Anupriya brings over 20 years of expertise and stands as a leading figure in modern dentistry at Hosur. She began her professional journey after graduating in 2000. Her passion for delivering exceptional dental care was further nurtured during six impactful years at Mathura Clinic, where she refined her clinical skills and deepened her commitment to patient wellbeing.
                </p>
                <p>
                  In 2004, Dr. Anupriya established Sakthi Dental Clinic in Hosur with a clear vision to make high-quality dental care accessible to all. Her dedication extends beyond private practice, reflected in her long-standing service with the Primary Health Center at Chandara Hospital, where she has been a trusted dental consultant for over a decade.
                </p>
                <p>
                  At Sakthi Dental Clinic, we believe that a healthy smile is a gateway to confidence and wellbeing. Our clinic blends advanced dental technology with a warm, patient-friendly environment to ensure every visit is comfortable and stress-free. From routine check-ups to specialized treatments, we prioritize personalized care tailored to your unique dental needs.
                </p>
                <p>
                  Whether you're looking for preventive care, cosmetic enhancements, or restorative solutions, Dr. Anupriya and her team are committed to delivering excellence at every step.
                </p>
                
                <div className="closing-message">
                  <strong>Because here, your smile isn’t just treated — it’s celebrated.</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-bg-light">
        <div className="container">
          <div className="vision-mission-grid">
            
            <div className="vm-card">
              <div className="vm-icon">
                <Target size={40} />
              </div>
              <h3 className="vm-title">Our Mission</h3>
              <p>
                At Sakthi Dental Clinic, our mission is to redefine oral healthcare by delivering personalized, compassionate, and advanced dental services. We are committed to creating a welcoming environment where patients feel comfortable and confident in taking charge of their dental health. By integrating state-of-the-art technology with patient-centric care, we ensure that every treatment enhances not only your smile but also your overall well-being. Continuous learning and innovation drive us to provide comprehensive solutions, from preventive care to complex dental procedures, all designed to promote long-lasting oral health.
              </p>
            </div>

            <div className="vm-card">
              <div className="vm-icon">
                <Heart size={40} />
              </div>
              <h3 className="vm-title">Our Vision</h3>
              <p>
                Our vision is to be a leading force in modern dentistry, known for setting new standards in patient care, innovation, and community engagement. At Sakthi Dental Clinic, we believe that building trust, encouraging preventive practices, and fostering a culture of excellence are key to making a lasting impact. We aspire to not only deliver exceptional dental outcomes but also to contribute positively to the community through awareness initiatives and outreach programs.
              </p>
              <p>
                With a focus on holistic care and a passion for brightening lives, we are dedicated to ensuring that every smile we treat reflects confidence, health, and happiness.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Team of Doctors */}
      <section className="section">
        <div className="container">
          <SectionTitle title="Our Team of Doctors" centered={true} />
          
          <div className="grid grid-cols-4">
            {doctors.map((doctor, index) => (
              <DoctorCard key={index} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
