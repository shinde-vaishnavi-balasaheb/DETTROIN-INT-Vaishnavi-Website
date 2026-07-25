// Footer section - quick links, social media and copyright information
import { schoolInfo, footerContent } from "../data/content";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="section-container footer__container">
        <div className="footer__column">
          <h3 className="footer__logo">{schoolInfo.name}</h3>
          <p className="footer__about">{footerContent.about}</p>
        </div>

        <div className="footer__column">
          <h4 className="footer__heading">Quick Links</h4>
          <ul className="footer__links">
            {footerContent.quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__column">
          <h4 className="footer__heading">Connect With Us</h4>
          <div className="footer__socials">
            {footerContent.socials.map((social) => (
              <a key={social.label} href={social.href} className="footer__social-link">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p>
          &copy; {year} {schoolInfo.name}. All rights reserved. | Redesigned
          for Dettroin Internship Assignment.
        </p>
      </div>
    </footer>
  );
}

export default Footer;