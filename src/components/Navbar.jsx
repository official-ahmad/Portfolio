import React, { useState } from "react";
import ThemeSwitch from "./ThemeSwitch";
// import myPhoto from "../assets/image.png";
import myPhoto from "/logo.jpg";
import "./Navbar.css";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  // { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const Navbar = ({ isLight, setIsLight, activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-brand">
          <div className="navbar-logo">
            <img src={myPhoto} alt="Ahmad Ali" />
          </div>
          <strong>Muhammad Ahmad.</strong>
        </div>

        <nav>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={
                    activeSection === link.href.slice(1)
                      ? "navbar-link--active"
                      : ""
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-right">
          <ThemeSwitch isLight={isLight} setIsLight={setIsLight} />

          <button
            className="navbar-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span
              className={`navbar-hamburger ${
                mobileOpen ? "navbar-hamburger--open" : ""
              }`}
            >
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="navbar-mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                activeSection === link.href.slice(1)
                  ? "navbar-link--active"
                  : ""
              }
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
