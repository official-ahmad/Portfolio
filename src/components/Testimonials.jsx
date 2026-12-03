import React from "react";
import TestimonialCard from "./TestimonialCard";
import { TESTIMONIALS } from "../data/testimonials";
import "./Testimonials.css";

const Testimonials = () => {
  return (
    <section id="testimonials" style={{ padding: "3.2rem 0" }}>
      <div className="section-title">
        <span className="tag">Testimonials</span>
        <h2>What people say</h2>
      </div>

      {/* Marquee Container */}
      <div className="testimonials-marquee">
        <div className="testimonials-track">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.name}-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
