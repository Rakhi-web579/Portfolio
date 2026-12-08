import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Copy, Check, ExternalLink } from 'lucide-react';
import './Contact.css';

// Paste your Web3Forms Access Key inside the quotes below (or set VITE_WEB3FORMS_KEY in client/.env)
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || 'c5411097-1cfb-45fa-88ad-b4e7e949b039';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [copiedField, setCopiedField] = useState('');

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.botcheck) return;

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      setStatus({
        type: 'error',
        text: 'Please add your Web3Forms Access Key in Contact.jsx (line 7) to enable email delivery.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'pending', text: 'Sending message...' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Rakhi Badhan Portfolio',
          subject: `New Portfolio Message from ${formData.name}`,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          botcheck: formData.botcheck,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({ type: 'success', text: '✦ Message sent directly to my inbox! Thank you for reaching out.' });
        setFormData({ name: '', email: '', message: '', botcheck: false });
      } else {
        setStatus({
          type: 'error',
          text: data.message || 'Could not send message. Please email rakhibadan25@gmail.com directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error — please try again or email rakhibadan25@gmail.com directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="hp-contact" id="contact">
      <div className="container">
        <motion.div
          className="owl-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <div className="section-kicker">
            <span>✦</span> CHAPTER 04 • CONTACT
          </div>
          <h2 className="section-title">
            GET IN <span className="gold-highlight">TOUCH</span>
          </h2>
          <div className="rune-divider">
            <span>✦</span>
          </div>
        </motion.div>

        <div className="owlery-grid">
          {/* Left: Direct Coordinates */}
          <motion.div
            className="arcane-panel owl-info-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
          >
            <span className="panel-sub-tag">DIRECT CHANNELS</span>
            <h3 className="owl-card-title">LET&apos;S CONNECT</h3>
            <p className="owl-card-desc">
              Have an internship opportunity, a full-stack project, or just want to say hello? Feel free to reach out directly.
            </p>

            <div className="owl-details-list">
              <div className="owl-detail-item">
                <div className="owl-detail-left">
                  <div className="owl-icon-box">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="owl-label">EMAIL</span>
                    <a href="mailto:rakhibadan25@gmail.com" className="owl-value">
                      rakhibadan25@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-rune-btn"
                  onClick={() => handleCopy('rakhibadan25@gmail.com', 'email')}
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="owl-detail-item">
                <div className="owl-detail-left">
                  <div className="owl-icon-box">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="owl-label">PHONE</span>
                    <span className="owl-value">+91 9317146557</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-rune-btn"
                  onClick={() => handleCopy('9317146557', 'phone')}
                  title="Copy Phone"
                >
                  {copiedField === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="owl-detail-item">
                <div className="owl-detail-left">
                  <div className="owl-icon-box">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="owl-label">LOCATION</span>
                    <span className="owl-value">NIT Hamirpur • Himachal Pradesh, India</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="owl-socials-row">
              <a
                href="https://linkedin.com/in/rakhi-badhan-b411a0348"
                target="_blank"
                rel="noreferrer"
                className="owl-social-chip"
              >
                LinkedIn <ExternalLink size={14} />
              </a>
              <a
                href="https://github.com/Rakhi-web579"
                target="_blank"
                rel="noreferrer"
                className="owl-social-chip"
              >
                GitHub <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            className="arcane-panel owl-form-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <span className="panel-sub-tag">DIRECT MESSAGE</span>
            <h3 className="owl-card-title">SEND A MESSAGE</h3>

            <div className="owl-form-group">
              <label htmlFor="owl-name">YOUR NAME</label>
              <input
                id="owl-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="owl-form-group">
              <label htmlFor="owl-email">EMAIL ADDRESS</label>
              <input
                id="owl-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="owl-form-group">
              <label htmlFor="owl-message">YOUR MESSAGE</label>
              <textarea
                id="owl-message"
                name="message"
                placeholder="Tell me about your project, role, or idea..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {/* Hidden honeypot field for spam protection */}
            <input
              type="checkbox"
              name="botcheck"
              checked={formData.botcheck}
              onChange={handleChange}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <button
              type="submit"
              className="btn-arcane btn-arcane-primary owl-submit-btn"
              disabled={isSubmitting}
            >
              <Send size={16} /> {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
            </button>

            {status.text && (
              <p className={`owl-status-msg ${status.type}`}>{status.text}</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
