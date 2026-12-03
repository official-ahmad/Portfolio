import React, { useState } from "react";
import {
  FaGithub,
  FaRegEnvelope,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { MdLocationOn } from "react-icons/md";
import "./Contact.css";

const WEB3FORMS_KEY = "8fbdfa5f-1785-4739-b4bd-6696facbb3ee";

const INFO = [
  { icon: FaRegEnvelope, label: "ahmadali516605@gmail.com", href: "mailto:ahmadali516605@gmail.com?subject=Portfolio%20inquiry" },
  { icon: MdLocationOn, label: "Based in Pakistan" },
];

const SOCIALS = [
  { href: "https://www.instagram.com/dev_protocol/", label: "Instagram", icon: FaInstagram },
  { href: "https://x.com/officialahmadev", label: "X", icon: FaXTwitter },
  { href: "https://www.linkedin.com/in/muhammad-ahmad-ali-4b24b436a/", label: "LinkedIn", icon: FaLinkedinIn },
  { href: "https://wa.me/923324670292", label: "WhatsApp", icon: FaWhatsapp },
  { href: "https://github.com/official-ahmad", label: "GitHub", icon: FaGithub },
  {
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=ahmadali516605@gmail.com&su=Portfolio%20Inquiry",
    label: "Email",
    icon: FaRegEnvelope,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: "Portfolio Contact Form",
        }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const btnLabel =
    status === "sending"
      ? "Sending…"
      : status === "success"
        ? "Sent!"
        : status === "error"
          ? "Failed — try again"
          : "Send Message";

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-container">
        <aside className="contact-aside" aria-labelledby="contact-title">
          <span className="tag">Contact</span>
          <h2 id="contact-title">Let&apos;s work together</h2>
          <p className="contact-intro">
            Have a project in mind or want to talk about an opportunity? Send me
            a message and I&apos;ll get back to you.
          </p>

          <div className="contact-info-list">
            {INFO.map(({ icon, label, href }) => (
              <div className="contact-info-row" key={label}>
                <span className="contact-info-icon">
                  {React.createElement(icon, {
                    size: 19,
                    "aria-hidden": true,
                  })}
                </span>
                {href ? (
                  <a className="contact-info-text contact-info-link" href={href}>
                    {label}
                  </a>
                ) : (
                  <span className="contact-info-text">{label}</span>
                )}
              </div>
            ))}
            <p className="contact-availability">
              Open to internships · Remote / On-site
            </p>
          </div>

          <div className="contact-divider" />
          <p className="contact-social-label">Find me on</p>
          <div className="contact-social-list">
            {SOCIALS.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                aria-label={label}
                title={label}
              >
                {React.createElement(icon, {
                  className: "contact-social-icon",
                  "aria-hidden": true,
                  focusable: false,
                })}
              </a>
            ))}
          </div>
        </aside>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          aria-busy={status === "sending"}
        >
          <div className="contact-field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="contact-input"
              placeholder="Your name"
              autoComplete="name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="contact-input"
              placeholder="you@example.com"
              autoComplete="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              className="contact-input"
              placeholder="What would you like to discuss?"
              required
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
            />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              className="contact-input"
              rows="5"
              placeholder="Tell me about your project..."
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />
          </div>
          <button
            type="submit"
            className="action-button"
            disabled={status === "sending"}
          >
            {btnLabel}
          </button>
          {status === "success" && (
            <p className="contact-form-success" role="status" aria-live="polite">
              Thanks! I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="contact-form-error" role="alert">
              Message could not be sent. Please try again or email me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
