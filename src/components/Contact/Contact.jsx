import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';
import ContactMap from './ContactMap';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-description">
          Get in touch with us for any inquiries or to start your fitness journey
        </p>
        <div className="contact-content">
          <div className="contact-left">
            <ContactInfo />
            <ContactForm />
          </div>
          <div className="contact-right">
            <ContactMap />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
