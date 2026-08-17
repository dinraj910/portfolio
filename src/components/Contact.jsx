import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://formsubmit.co/ajax/dinrajdinesh564@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: form.subject,
          message: form.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(null), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus(null), 5000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        
        <div className="contact-banner-cta reveal">
          <a href="mailto:dinrajdinesh564@gmail.com" className="big-cta-text">
            Let's build<br/>something<br/>exceptional. ↗
          </a>
        </div>

        <div className="contact-grid">
          <div className="contact-meta reveal">
            <p className="role-company">Based In</p>
            <p className="role-title" style={{ fontSize: '1.4rem', marginBottom: '2rem' }}>Kottayam, Kerala, India</p>
            
            <p className="role-company">Availability</p>
            <p className="role-title" style={{ fontSize: '1.4rem', marginBottom: '2rem' }}>Open for Opportunities</p>

            <div style={{ marginTop: '3rem' }}>
              <p className="role-company">Socials</p>
              <div className="social-bar" style={{ marginTop: '1rem' }}>
                <a href="https://linkedin.com/in/dinraj-k-dinesh-07956b254" target="_blank" rel="noopener noreferrer" className="social-link">LN</a>
                <a href="https://github.com/dinraj910" target="_blank" rel="noopener noreferrer" className="social-link">GH</a>
                <a href="https://huggingface.co/dinraj" target="_blank" rel="noopener noreferrer" className="social-link">HF</a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap reveal" style={{ transitionDelay: '0.2s' }}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input 
                type="text" 
                name="name"
                className="form-input" 
                placeholder="Your Name" 
                value={form.name}
                onChange={handleChange}
                required 
              />
              <input 
                type="email" 
                name="email"
                className="form-input" 
                placeholder="Email Address" 
                value={form.email}
                onChange={handleChange}
                required 
              />
              <input 
                type="text" 
                name="subject"
                className="form-input" 
                placeholder="Subject" 
                value={form.subject}
                onChange={handleChange}
                required 
              />
              <textarea 
                name="message"
                className="form-input" 
                placeholder="Tell me about your project..." 
                rows="3" 
                style={{ resize: 'none' }} 
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
              
              <button 
                type="submit" 
                className="btn btn-coral" 
                style={{ marginTop: '1rem', alignSelf: 'flex-start' }}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Send Inquiry ↗'}
              </button>

              {status === 'success' && (
                  <div style={{ color: '#38ef7d', marginTop: '1rem', fontSize: '0.9rem', fontFamily: 'var(--font-heading)' }}>
                      ✓ Message sent successfully! I'll get back to you soon.
                  </div>
              )}

              {status === 'error' && (
                  <div style={{ color: 'var(--accent-coral)', marginTop: '1rem', fontSize: '0.9rem', fontFamily: 'var(--font-heading)' }}>
                      Something went wrong. Please email me directly at dinrajdinesh564@gmail.com
                  </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
