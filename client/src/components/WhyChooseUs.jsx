
import React from "react";
import "./WhyChooseUs.css";

const reasons = [
  {
    number: "01",
    icon: "✦",
    title: "Creative Thinking",
    description:
      "We turn innovative ideas into meaningful digital experiences that help businesses stand out.",
    tag: "Innovation",
  },
  {
    number: "02",
    icon: "◈",
    title: "Smart Development",
    description:
      "We use modern technologies and intelligent solutions to build powerful digital products.",
    tag: "Technology",
  },
  {
    number: "03",
    icon: "↗",
    title: "Result Driven",
    description:
      "Every solution is designed with a focus on performance, scalability and business growth.",
    tag: "Performance",
  },
  {
    number: "04",
    icon: "◇",
    title: "Reliable Support",
    description:
      "We believe in long-term relationships and provide dependable support throughout your journey.",
    tag: "Commitment",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">

        {/* Section Heading */}
        <div className="why-heading">
          <span className="why-label">
            WHY CHOOSE US
          </span>

          <h2>
            More Than Technology.
            <br />
            <span>We Build Possibilities.</span>
          </h2>

          <p>
            We combine creativity, technology and strategy
            to transform your ideas into impactful digital solutions.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="why-grid">
          {reasons.map((reason) => (
            <div className="why-card" key={reason.number}>

              <div className="why-card-top">
                <div className="why-icon">
                  {reason.icon}
                </div>

                <span className="why-number">
                  {reason.number}
                </span>
              </div>

              <h3>{reason.title}</h3>

              <p>{reason.description}</p>

              <div className="why-card-bottom">
                <span className="why-tag">
                  {reason.tag}
                </span>

                <span className="why-arrow">
                  ↗
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="why-cta">
          <div>
            <h3>Ready to build something extraordinary?</h3>
            <p>Let's turn your next big idea into reality.</p>
          </div>

          <a href="#contact" className="why-cta-button">
            Let's Talk <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
