import FooterBrand from './FooterBrand';
import FooterLinks from './FooterLinks';
import FooterCopyright from './FooterCopyright';
import './Footer.css';

const informationLinks = [
  { label: 'About Us', href: '#' },
  { label: 'Classes', href: '#classes' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Blog', href: '#' }
];

const helpfulLinks = [
  { label: 'Services', href: '#' },
  { label: 'Support', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
  { label: 'Privacy Policy', href: '#' }
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <FooterBrand />
          <FooterLinks title="Information" links={informationLinks} />
          <FooterLinks title="Helpful Links" links={helpfulLinks} />
        </div>
        <FooterCopyright />
      </div>
    </footer>
  );
};

export default Footer;
