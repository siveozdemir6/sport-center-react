const FooterCopyright = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="footer-copyright">
      <p>&copy; {currentYear} Sport Center. All rights reserved.</p>
    </div>
  );
};

export default FooterCopyright;
