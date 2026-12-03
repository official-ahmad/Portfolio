import React, { useEffect, useState } from "react";
import myPhoto from "../assets/image.png";
import "./Hero.css";

const ROLES = [
  "Full‑Stack Developer",
  "MERN Stack Developer",
  "React Developer",
  "Backend Engineer",
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let speed = deleting ? 40 : 80;

    if (!deleting && charIndex === currentRole.length) {
      speed = 1800;
      const t = setTimeout(() => setDeleting(true), speed);
      return () => clearTimeout(t);
    }

    if (deleting && charIndex === 0) {
      const t = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 0);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setCharIndex((prev) => prev + (deleting ? -1 : 1));
    }, speed);
    return () => clearTimeout(t);
  }, [charIndex, deleting, roleIndex]);

  return (
    <section className="hero-section">
      <div className="hero-copy">
        {/* <span className="tag">Muhamad Ahmad</span> */}
        <h1>
          <span className="hero-typed-text">
            {ROLES[roleIndex].substring(0, charIndex)}
          </span>
          <span className="hero-cursor">|</span>
          <br />
          <span className="hero-headline-copy">
            crafting clean, fast, and modern web apps.
          </span>
        </h1>
        <p>
          I build web applications with <strong>MongoDB</strong>,{" "}
          <strong>Express</strong>, <strong>React</strong>, and{" "}
          <strong>Node.js</strong>. I’m currently open to MERN-stack internship
          opportunities in Pakistan and remotely.
        </p>
        <div className="hero-meta">
          <span className="tag">Open to Internships</span>
          <span className="tag">Remote / On‑site</span>
          <span className="tag">Based in Pakistan</span>
        </div>
        <div className="hero-actions">
          <a className="hero-button hero-button--primary" href="#projects">
            View Projects
          </a>
          <a className="hero-button hero-button--ghost" href="#contact">
            Contact Me
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo">
          <img src={myPhoto} alt="Ahmad Ali" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
