import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate contact form submission
    console.log('Contact inquiry received:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page">
      {/* Header */}
      <section className="contact-header">
        <div className="container text-center animate-fade-in">
          <span className="section-subtitle">GET IN TOUCH</span>
          <h1>CONTACT THE TEMPLE</h1>
          <p className="section-desc">
            Have questions regarding gym access, plans, or trainer bookings? Drop us a message, and our staff will respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="contact-details-section">
        <div className="container grid-2">
          {/* Info Side */}
          <div className="contact-info-panel">
            <span className="section-subtitle">DIRECT INFO</span>
            <h2>TALK TO US</h2>
            <p className="panel-desc">
              Visit our facility for a tour or contact us directly through these coordinates.
            </p>

            <div className="contact-cards-stack">
              <div className="glass-card contact-detail-card glow-card-orange">
                <MapPin className="detail-icon" size={24} />
                <div>
                  <h4>Location</h4>
                  <p>60/3 1st and 2nd floor, Opposite haldighati, Pratap nagar, Jaipur-302033, Rajasthan</p>
                </div>
              </div>

              <div className="glass-card contact-detail-card glow-card-orange">
                <Phone className="detail-icon" size={24} />
                <div>
                  <h4>Phone Support</h4>
                  <p>+91 92575 70348 (Mon-Sat 9AM-6PM)</p>
                </div>
              </div>

              <div className="glass-card contact-detail-card glow-card-orange">
                <Mail className="detail-icon" size={24} />
                <div>
                  <h4>Email</h4>
                  <p>aditya.sharma13804@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="glass-card contact-form-card glow-card-orange">
            <h3>Send Message</h3>
            {submitted ? (
              <div className="contact-success-banner animate-fade-in">
                <div className="success-icon-container">
                  <Check size={28} />
                </div>
                <h4>Message Sent!</h4>
                <p>Thank you for reaching out. We have logged your request and will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. john@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Membership inquiry"
                    className="form-input"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Describe your request..."
                    className="form-input text-area"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-full">
                  <Send size={18} />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
