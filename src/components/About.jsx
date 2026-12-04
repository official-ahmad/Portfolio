import React from "react";
import "./About.css";
const About = () => {
  return (
    <section id="about" className="reveal">
      <div className="section-title">
        <span className="tag">Introduction</span>
        <h2>About Me</h2>
      </div>

      <div className="about-grid">
        <div className="about-text">
          <p
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "2rem",
              background: "var(--card)",
              borderRadius: "22px",
              border: "1px solid var(--border)",
              fontSize: "1.1rem",
              lineHeight: "1.8",
              color: "var(--text)",
            }}
          >
            I’m <strong>Muhammad Ahmad,</strong> a full-stack web developer
            focused on building responsive web applications with{" "}
            <strong>React, Node.js, Express, and MongoDB.</strong>My portfolio
            includes rental management, student records, e-commerce, and REST
            API projects.
          </p>

          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.8",
              color: "var(--text)",
              marginTop: "1rem",
            }}
          >
            I enjoy solving practical problems and improving my skills through
            hands-on projects, with a focus on clear interfaces and maintainable
            code.
          </p>
        </div>

        <div className="about-details">
          <div
            className="about-card"
            style={{
              padding: "1.5rem",
              marginBottom: "1.5rem",
              borderLeft: "4px solid #0ea5a4",
              display: "flex",
              alignItems: "center",
              gap: "1.2rem",
            }}
          >
            <img
              src="/Air.jpg"
              alt="Air University"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
                border: "2px solid var(--border)",
              }}
            />
            <div>
              <h4 style={{ color: "#0ea5a4", marginBottom: "0.5rem" }}>
                Education
              </h4>
              <p>
                <strong>Bachelor of Science — Computer Science</strong>
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                Air University Islamabad • 2026 – 2030
              </p>
            </div>
          </div>

          <div
            className="about-card"
            style={{
              padding: "1.5rem",
              marginBottom: "1.5rem",
              borderLeft: "4px solid var(--brand)",
              display: "flex",
              alignItems: "center",
              gap: "1.2rem",
            }}
          >
            <img
              src="/Punjab-College-logo.jpg"
              alt="Punjab College"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
                border: "2px solid var(--border)",
              }}
            />
            <div>
              <h4 style={{ color: "var(--brand)", marginBottom: "0.5rem" }}>
                Education
              </h4>
              <p>
                <strong>Intermediate in Computer Science (ICS)</strong>
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                Punjab College • 2022 – 2024
              </p>
            </div>
          </div>

          <div
            className="about-card"
            style={{
              padding: "1.5rem",
              marginBottom: "1.5rem",
              borderLeft: "4px solid #a855f7",
              display: "flex",
              alignItems: "center",
              gap: "1.2rem",
            }}
          >
            <img
              src="/Ideoverrsty-logo.png"
              alt="Ideoversity"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
                border: "2px solid var(--border)",
              }}
            />
            <div>
              <h4 style={{ color: "#a855f7", marginBottom: "0.5rem" }}>
                Certification
              </h4>
              <p>
                <strong>Full-Stack Web Development Certification</strong>
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                Ideoversity, Arfa Karim Tower, Lahore • 2024
              </p>
            </div>
          </div>

          <div
            className="about-card"
            style={{
              padding: "1.5rem",
              borderLeft: "4px solid #22c55e",
              display: "flex",
              alignItems: "center",
              gap: "1.2rem",
            }}
          >
            <img
              src="/Fiverr-2.jpg"
              alt="Fiverr"
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
                border: "2px solid var(--border)",
              }}
            />
            <div>
              <h4 style={{ color: "#22c55e", marginBottom: "0.5rem" }}>
                Current Role
              </h4>
              <p>
                <strong>Web Developer / Freelancer</strong>
              </p>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                Self-Employed • Present
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
