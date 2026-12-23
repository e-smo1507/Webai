
import React from "react";
import "./OurProcess.css";

const steps = [
  {
    number: "01",
    icon: "⌕",
    title: "Discover",
    description:
      "We understand your business, goals and requirements to identify the right solution.",
    tag: "Understanding"
  },
  {
    number: "02",
    icon: "✧",
    title: "Plan",
    description:
      "We create a clear strategy and roadmap to turn your ideas into a practical solution.",
    tag: "Strategy"
  },
  {
    number: "03",
    icon: "⌘",
    title: "Develop",
    description:
      "Our team builds your solution using modern technologies and development practices.",
    tag: "Execution"
  },
  {
    number: "04",
    icon: "↗",
    title: "Deliver",
    description:
      "We launch, test and support the solution to ensure everything works smoothly.",
    tag: "Growth"
  }
];

function OurProcess() {
  return (
    <section className="process-section" id="process">
      <div className="process-container">

        {/* Heading */}
        <div className="process-heading">
          <span className="process-label">HOW WE WORK</span>

          <h2>
            From Idea to Impact.
            <br />
            <span>Our Process Makes It Happen.</span>
          </h2>

          <p>
            A simple and structured approach to transforming
            your ideas into powerful digital solutions.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <div className="process-card" key={step.number}>

              <div className="process-card-top">
                <div className="process-icon">{step.icon}</div>
                <span className="process-number">{step.number}</span>
              </div>

              <span className="process-tag">{step.tag}</span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              <div className="process-bottom">
                <span>STEP {step.number}</span>
                <span className="process-arrow">↗</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default OurProcess;
