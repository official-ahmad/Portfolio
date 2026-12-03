import React from "react";
import { FaGithub } from "react-icons/fa6";
import "./TestimonialCard.css";

const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const getAvatarColor = (name) => {
  const colors = [
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#06b6d4",
    "#ef4444",
    "#eab308",
  ];
  return colors[name.charCodeAt(0) % colors.length];
};

const TestimonialCard = ({ testimonial }) => {
  if (!testimonial) return null;

  const avatarColor = getAvatarColor(testimonial.name);
  const avatarStyle = testimonial.avatar
    ? { backgroundImage: `url("${testimonial.avatar}")` }
    : { backgroundColor: avatarColor };

  return (
    <article className="testimonial-card">
      <span className="testimonial-quote" aria-hidden="true">
        “
      </span>
      <p className="testimonial-review">{testimonial.review}</p>
      <div className="testimonial-divider" />
      <div className="testimonial-person">
        <div className="testimonial-avatar" style={avatarStyle}>
          {!testimonial.avatar && getInitials(testimonial.name)}
        </div>
        <div className="testimonial-identity">
          <h3>{testimonial.name}</h3>
          <p>{testimonial.designation}</p>
        </div>
        {testimonial.github && (
          <a
            href={testimonial.github}
            target="_blank"
            rel="noopener noreferrer"
            className="testimonial-github"
            aria-label={`View ${testimonial.name} on GitHub`}
            title="View GitHub profile"
          >
            <FaGithub aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};

export default TestimonialCard;
