const FooterLinks = ({ title, links }) => {
  return (
    <div className="footer-links">
      <h4>{title}</h4>
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinks;
