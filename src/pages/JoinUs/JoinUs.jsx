import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PersonalInfoForm from './PersonalInfoForm';
import MembershipSelection from './MembershipSelection';
import AdditionalOptions from './AdditionalOptions';
import BenefitsSection from './BenefitsSection';
import SuccessMessage from './SuccessMessage';
import './JoinUs.css';

const JoinUs = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    address: '',
    fitnessGoals: '',
    terms: false,
    newsletter: false
  });
  const [selectedMembership, setSelectedMembership] = useState('monthly');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const submissionData = {
      ...formData,
      membership: selectedMembership
    };

    console.log('Registration submitted:', submissionData);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        age: '',
        gender: '',
        address: '',
        fitnessGoals: '',
        terms: false,
        newsletter: false
      });
      setSelectedMembership('monthly');
    }, 3000);
  };

  return (
    <div className="join-us-page">
      <Navbar alwaysBlue={true} />
      <section className="join-us-section">
        <div className="container">
          <h2 className="section-title">Join Our Community</h2>
          <p className="section-description">
            Start your fitness journey today and become part of the Sport Center family
          </p>

          <div className="join-us-content">
            <form className="registration-form" onSubmit={handleSubmit}>
              <PersonalInfoForm formData={formData} onChange={handleChange} />
              <MembershipSelection
                selectedMembership={selectedMembership}
                onChange={setSelectedMembership}
              />
              <AdditionalOptions formData={formData} onChange={handleChange} />
              <button type="submit" className="submit-btn">
                Complete Registration
              </button>
            </form>

            <BenefitsSection />
          </div>

          <SuccessMessage show={showSuccess} />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default JoinUs;
