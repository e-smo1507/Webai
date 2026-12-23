import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const handleChange =(e)=>{
    const {name, value}=e.target;
    setFormData({
      ...formData,
      [name]:value
    });
  };
 const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("Sending Form Data:", formData);

  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (response.ok) {
      alert("Contact submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });

      setSubmitted(true);
    } else {
      alert(data.message || "Something went wrong!");
    }

  } catch (error) {
    console.error("Submission Error:", error);
    alert("Unable to connect to backend!");
  }
};
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="contact-label">GET IN TOUCH</span>

          <h2>
            Let's Build Something
            <br />
            <span>Great Together.</span>
          </h2>

          <p>
            Have an idea or a project in mind?
            Let's discuss how we can bring it to life.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's start a conversation.</h3>

            <p>
              Tell us about your requirements.
              Our team will help you find the right solution.
            </p>

            <div className="contact-info-card">
              <div className="contact-info-icon">✉</div>
              <div>
                <h4>Email Us</h4>
                <p>Send us your project enquiry</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">⌖</div>
              <div>
                <h4>Our Approach</h4>
                <p>Solutions tailored to your business</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">◷</div>
              <div>
                <h4>Let's Connect</h4>
                <p>We're ready to discuss your ideas</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <h3>Send Us a Message</h3>

            <div className="contact-input-row">
              <div className="contact-field">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-input-row">
              <div className="contact-field">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us about your project..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <span>↗</span>
            </button>

            {submitted && (
             <p className="contact-demo-message">
              Thank you! Your message has been submitted successfully.
              </p>
            )}

          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
