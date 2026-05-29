import { useState } from 'react';
import { siteMeta } from '../../data/portfolio';
import { useReveal } from '../../hooks/useReveal';
import SectionHeader from '../SectionHeader/SectionHeader';
import styles from './Contact.module.css';

const initialForm = { name: '', email: '', subject: '', message: '' };

// Your Vercel backend URL
const API_URL = 'https://portfolio-backend-opal-three.vercel.app/api/contact';

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const { ref, isVisible } = useReveal();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form)
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStatus('success');
        setForm(initialForm);
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        console.error('Server error:', data.error);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Contact"
          title="Let's Work Together"
          subtitle="Have a project in mind? I'd love to hear about it. Send me a message and I'll respond soon."
        />

        <div
          ref={ref}
          className={`${styles.wrapper} ${isVisible ? styles.visible : ''}`}
        >
          <aside className={styles.info}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Get in touch</h3>
              <p className={styles.infoText}>
                I&apos;m currently open to freelance projects and full-time
                opportunities. Let&apos;s build something great together.
              </p>

              <ul className={styles.contactList}>
                <li>
                  <span className={styles.contactIcon}>✉️</span>
                  <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
                </li>
                <li>
                  <span className={styles.contactIcon}>📍</span>
                  <span>{siteMeta.location}</span>
                </li>
              </ul>

              <div className={styles.social}>
                <a
                  href={siteMeta.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  GitHub
                </a>
                <a
                  href={siteMeta.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  LinkedIn
                </a>
                <a
                  href={siteMeta.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  Twitter
                </a>
              </div>
            </div>
          </aside>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  autoComplete="name"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@email.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project inquiry"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows={5}
                required
              />
            </div>

            <button
              type="submit"
              className={styles.submit}
              disabled={status === 'sending'}
            >
              {status === 'sending' && <span className={styles.spinner} />}
              {status === 'sending'
                ? 'Sending...'
                : status === 'success'
                  ? 'Message Sent! ✓'
                  : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className={styles.successMsg} role="status">
                Thanks for reaching out! I&apos;ll get back to you soon.
              </p>
            )}
            
            {status === 'error' && (
              <p className={styles.errorMsg} role="status">
                Failed to send message. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}