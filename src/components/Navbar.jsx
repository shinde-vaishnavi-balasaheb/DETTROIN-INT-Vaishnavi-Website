// Navbar component - sticky navigation bar with responsive mobile menu
import { useState, useEffect } from "react";
import { schoolInfo, navLinks } from "../data/content";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const headerClass = scrolled ? "navbar navbar--scrolled" : "navbar";
  const linksClass = isOpen ? "navbar__links navbar__links--open" : "navbar__links";
  const toggleClass = isOpen ? "navbar__toggle navbar__toggle--open" : "navbar__toggle";

  return (
    <header className={headerClass}>
      <div className="navbar__container">
        <a href="#home" className="navbar__logo">
          {schoolInfo.name}
        </a>

        <nav className={linksClass}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link" onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
        </nav>

        <button className={toggleClass} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle navigation menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;