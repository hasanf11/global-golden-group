import { useEffect, useState } from 'react';
import { Reveal, SplitWords } from '../effects/primitives.jsx';
import { Logo } from './Logo.jsx';
import * as I from './Icons.jsx';
import { contact, regionalDesks, pages } from '../data.js';

const interests = [
  'Training for my team / organization',
  'Individual enrollment',
  'AI-PMP Program',
  'Strategic Business & Leadership Diploma',
  'Consulting (OD, ISO, recruitment)',
  'Executive coaching',
  'Other',
];

export function Contact() {
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [interest, setInterest] = useState(() => {
    try { return new URLSearchParams(window.location.search).get('interest') || ''; } catch { return ''; }
  });

  const options = interest && !interests.includes(interest) ? [interest, ...interests] : interests;

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setState('sending');
    try {
      const res = await fetch('/api/contact.php', { method: 'POST', body: new FormData(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error();
      setState('sent');
      form.reset();
    } catch {
      setState('error');
    }
  }

  return (
    <section className="section contact contact-page" id="contact">
      <div className="container contact-grid">
        <div className="contact-info">
          <Reveal as="h2" className="h3">Talk to us directly</Reveal>

          <Reveal className="contact-cards" delay={0.15}>
            <a className="c-card c-wa" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener">
              <span className="c-ic"><I.WhatsApp /></span>
              <span><small>WhatsApp</small>{contact.phones[0]}</span>
              <I.ArrowUpRight className="c-go" width={18} height={18} />
            </a>
            <a className="c-card" href={`mailto:${contact.email}`}>
              <span className="c-ic"><I.Mail /></span>
              <span><small>Email</small>{contact.email}</span>
              <I.ArrowUpRight className="c-go" width={18} height={18} />
            </a>
            <a className="c-card" href={`tel:${contact.phones[1].replace(/\s/g, '')}`}>
              <span className="c-ic"><I.Phone /></span>
              <span><small>Phone</small>{contact.phones[1]}</span>
              <I.ArrowUpRight className="c-go" width={18} height={18} />
            </a>
            <div className="c-card c-static">
              <span className="c-ic"><I.Pin /></span>
              <span><small>Headquarters</small>{contact.address[0]}, {contact.address[1]}</span>
            </div>
          </Reveal>

          <Reveal className="desks" delay={0.2}>
            <p className="desks-k">Regional desks</p>
            <ul>
              {regionalDesks.map(([city, mail]) => (
                <li key={city}><a href={`mailto:${mail}`}>{city}</a></li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="form-card" delay={0.1} id="form">
          {state === 'sent' ? (
            <div className="form-done" role="status">
              <span className="done-ic"><I.Check width={28} height={28} /></span>
              <h3 className="h3">Thank you — message received.</h3>
              <p className="body">Our team will be in touch shortly. For anything urgent, reach us on WhatsApp.</p>
              <button className="btn btn-ghost" onClick={() => setState('idle')}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="field-row">
                <label className="field">
                  <span>Full name</span>
                  <input name="name" required autoComplete="name" maxLength={120} />
                </label>
                <label className="field">
                  <span>Job title</span>
                  <input name="title" autoComplete="organization-title" maxLength={120} />
                </label>
              </div>
              <div className="field-row">
                <label className="field">
                  <span>Organization</span>
                  <input name="company" autoComplete="organization" maxLength={160} />
                </label>
                <label className="field">
                  <span>Phone / WhatsApp</span>
                  <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
                </label>
              </div>
              <label className="field">
                <span>Work email</span>
                <input name="email" type="email" required autoComplete="email" maxLength={160} />
              </label>
              <label className="field">
                <span>I’m interested in</span>
                <select name="interest" value={interest || interests[0]} onChange={(e) => setInterest(e.target.value)}>
                  {options.map((x) => <option key={x}>{x}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Message</span>
                <textarea name="message" rows={4} maxLength={3000} placeholder="Team size, timing, goals…" />
              </label>
              {/* honeypot */}
              <label className="hp" aria-hidden="true">
                Website <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <button className="btn btn-dark btn-block" disabled={state === 'sending'}>
                {state === 'sending' ? 'Sending…' : <>Send message <I.Arrow /></>}
              </button>
              {state === 'error' && (
                <p className="form-error" role="alert">
                  Something went wrong. Please email us at <a href={`mailto:${contact.email}`}>{contact.email}</a> or message us on WhatsApp.
                </p>
              )}
              <p className="form-note">We respect your privacy and never share your details.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p>
              A professional membership organization supporting people around the world to achieve their
              full potential through high-quality training, consulting and coaching.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <p className="footer-k">Explore</p>
            <a href="/">Home</a>
            {pages.map((n) => <a key={n.id} href={n.href}>{n.label}</a>)}
            <a href={contact.aiPmpUrl}>AI-PMP Program</a>
            <a href="/files/GGGROUP_Company_Profile.pdf" target="_blank" rel="noopener">Company profile (PDF)</a>
          </nav>
          <div className="footer-nav">
            <p className="footer-k">Reach us</p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            {contact.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>)}
            <span>{contact.address[1]}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Global Golden Group. All rights reserved.</p>
          <div className="socials">
            <a href={contact.instagramFounder} target="_blank" rel="noopener" aria-label="Dr. Joumana Fakih on Instagram"><I.Instagram /></a>
            <a href={contact.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><I.LinkedIn /></a>
            <a href={contact.facebook} target="_blank" rel="noopener" aria-label="Facebook"><I.Facebook /></a>
            <a href={contact.youtube} target="_blank" rel="noopener" aria-label="YouTube"><I.YouTube /></a>
          </div>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">GGGROUP</div>
    </footer>
  );
}

// Sticky action bar on phones, shown after the hero.
export function MobileDock() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      setShow(window.scrollY > window.innerHeight * 0.6 && !nearBottom);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`dock ${show ? 'is-on' : ''}`} aria-hidden={!show}>
      <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener" className="dock-wa" aria-label="Chat on WhatsApp" tabIndex={show ? 0 : -1}>
        <I.WhatsApp width={22} height={22} />
      </a>
      <a href="/contact/" className="dock-btn dock-ghost" tabIndex={show ? 0 : -1}>Enquire</a>
      <a href={contact.aiPmpUrl} className="dock-btn dock-gold" tabIndex={show ? 0 : -1}>Start AI-PMP</a>
    </div>
  );
}
