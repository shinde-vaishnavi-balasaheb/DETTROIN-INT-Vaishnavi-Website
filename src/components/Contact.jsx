// Contact section - contact form and school contact information
import { useState } from "react";
import { schoolInfo } from "../data/content";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Note: This is a frontend-only form for demo purposes.
    // For real form submission, connect this to a service like Formspree,
    // or build an Express.js backend API to handle submissions.
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <h2 className="section-heading">Get In Touch</h2>
        <p className="section-subheading">
          We'd love to hear from you. Reach out with any questions.
        </p>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__info-item">
              <span className="contact__info-label">Address</span>
              <span className="contact__info-value">{schoolInfo.address}</span>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-label">Phone</span>
              <span className="contact__info-value">{schoolInfo.phone}</span>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-label">Email</span>
              <span className="contact__info-value">{schoolInfo.email}</span>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="contact__input"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="contact__input"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="contact__textarea"
            ></textarea>
            <button type="submit" className="contact__submit">
              Send Message
            </button>
            {submitted && (
              <p className="contact__success">
                Thank you! Your message has been received.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;