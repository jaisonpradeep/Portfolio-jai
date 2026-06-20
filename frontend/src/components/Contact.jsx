import React, { useState } from 'react';
import axios from 'axios';
import gsap from 'gsap';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: false
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus('error');
      setErrorMessage('Web3Forms Access Key is missing. Please configure VITE_WEB3FORMS_ACCESS_KEY in your environment variables.');
      return;
    }

    const payload = {
      access_key: accessKey,
      name: formData.name,
      email: formData.email,
      subject: formData.subject || 'New Contact Form Submission',
      message: formData.message,
      botcheck: formData.botcheck
    };

    try {
      const response = await axios.post('https://api.web3forms.com/submit', payload);
      if (response.data.success) {
        setStatus('success');
        
        // Reset form inputs after sending
        setFormData({ name: '', email: '', subject: '', message: '', botcheck: false });

        // Trigger green button bounce animation
        const btn = document.querySelector('.submit-btn');
        if (btn) {
          gsap.fromTo(btn, { scale: 0.95 }, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)' });
        }

        // Return to idle state after 5 seconds to let them send another message
        setTimeout(() => {
          setStatus('idle');
        }, 5000);
      } else {
        setStatus('error');
        setErrorMessage(response.data.message || 'Error occurred while sending message.');
      }
    } catch (err) {
      console.error('Contact Form Post Error:', err);
      setStatus('error');
      setErrorMessage(
        err.response?.data?.message || 'Unable to connect to Web3Forms. Please try again later.'
      );
    }
  };

  // Button text and style based on state
  let buttonText = 'Send Message →';
  let buttonStyle = {};

  if (status === 'sending') {
    buttonText = 'Sending…';
  } else if (status === 'success') {
    buttonText = 'Message Sent ✓';
    buttonStyle = {
      background: 'linear-gradient(135deg, #22c55e, #16a34a)'
    };
  } else if (status === 'error') {
    buttonText = 'Error, Retry →';
    buttonStyle = {
      background: 'linear-gradient(135deg, #ef4444, #dc2626)'
    };
  }

  return (
    <section id="contact">
      <div className="contact-wrap">
        <span className="section-label reveal-el" style={{ display: 'block' }}>Get In Touch</span>
        <h2 className="section-heading reveal-el">Let's build something<br /><em>extraordinary</em> together.</h2>
        <p className="section-sub reveal-el" style={{ margin: '0 auto' }}>Have a project in mind or just want to say hello? I'd love to hear from you.</p>
        
        <form className="contact-form reveal-el" id="contact-form" onSubmit={handleSubmit}>
          <input
            type="checkbox"
            name="botcheck"
            checked={formData.botcheck}
            onChange={handleChange}
            style={{ display: 'none' }}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="input-wrap">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={status === 'sending'}
              />
              <div className="input-border"></div>
            </div>
            <div className="input-wrap">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={status === 'sending'}
              />
              <div className="input-border"></div>
            </div>
          </div>
          <div className="input-wrap">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <div className="input-border"></div>
          </div>
          <div className="input-wrap">
            <textarea
              name="message"
              placeholder="Tell me about your project…"
              value={formData.message}
              onChange={handleChange}
              required
              disabled={status === 'sending'}
            ></textarea>
            <div className="input-border"></div>
          </div>
          
          {status === 'error' && (
            <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '5px' }}>{errorMessage}</p>
          )}
          {status === 'success' && (
            <p style={{ color: '#22c55e', fontSize: '0.85rem', marginTop: '5px' }}>Your message has been received! Jaison will get back to you shortly.</p>
          )}

          <button
            type="submit"
            className="submit-btn"
            style={buttonStyle}
            disabled={status === 'sending'}
          >
            {buttonText}
          </button>
        </form>

        <div className="contact-info">
          <a href="mailto:jaison@example.com" className="contact-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            jaison@example.com
          </a>
          <a href="#" className="contact-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
            </svg>
            GitHub
          </a>
          <a href="#" className="contact-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
