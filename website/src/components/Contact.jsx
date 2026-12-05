import { useEffect, useRef, useState } from 'react';
import { Reveal, SplitWords } from '../effects/primitives.jsx';
import { Logo } from './Logo.jsx';
import * as I from './Icons.jsx';
import { validateForm } from '../effects/validate.js';
import { contact, regionalDesks, pages, ui, interests, trainingFormats, isAr, landings, landingUi, coaching, L, waLink } from '../data.js';

const SERVICE_KEYS = ['company', 'training', 'coaching', 'other'];

const C = ui.contactPage;

export function Contact() {
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [interest, setInterest] = useState('');
  const [format, setFormat] = useState('');
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);
  useEffect(() => {
    // ?service=company|training|coaching preselects the service; ?format= adds the training format;
    // ?interest= (a program name) is shown as its own option.
    const q = new URLSearchParams(window.location.search);
    const svc = SERVICE_KEYS.indexOf(q.get('service'));
    if (q.get('interest')) setInterest(q.get('interest').slice(0, 200));
    else if (svc >= 0) setInterest(interests[svc]);
    const f = trainingFormats.find((x) => x.id === q.get('format'));
    if (f) setFormat(f.title);
  }, []);

  const options = interest && !interests.includes(interest) ? [interest, ...interests] : interests;

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validateForm(form)) return;
    setState('sending');
    try {
      const fd = new FormData(form);
      fd.set('t', String(Date.now() - opened.current)); // time on form (bot check)
      const res = await fetch('/api/contact', { method: 'POST', body: fd });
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
          <Reveal as="h2" className="h3">{C.direct}</Reveal>

          <Reveal className="contact-cards" delay={0.15}>
            <a className="c-card c-wa" href={waLink()} target="_blank" rel="noopener">
              <span className="c-ic"><I.WhatsApp /></span>
              <span><small>{C.whatsapp}</small><bdi dir="ltr">{contact.phones[0]}</bdi></span>
              <I.ArrowUpRight className="c-go" width={18} height={18} />
            </a>
            <a className="c-card" href={`mailto:${contact.email}`}>
              <span className="c-ic"><I.Mail /></span>
              <span><small>{C.email}</small><bdi dir="ltr">{contact.email}</bdi></span>
              <I.ArrowUpRight className="c-go" width={18} height={18} />
            </a>
            <a className="c-card" href={`tel:${contact.phones[1].replace(/\s/g, '')}`}>
              <span className="c-ic"><I.Phone /></span>
              <span><small>{C.phone}</small><bdi dir="ltr">{contact.phones[1]}</bdi></span>
              <I.ArrowUpRight className="c-go" width={18} height={18} />
            </a>
            {contact.phones[2] && (
              <a className="c-card" href={`tel:${contact.phones[2].replace(/\s/g, '')}`}>
                <span className="c-ic"><I.Phone /></span>
                <span><small>{C.phoneOman}</small><bdi dir="ltr">{contact.phones[2]}</bdi></span>
                <I.ArrowUpRight className="c-go" width={18} height={18} />
              </a>
            )}
            <div className="c-card c-static">
              <span className="c-ic"><I.Pin /></span>
              <span><small>{C.hq}</small>{contact.address.join(isAr ? '، ' : ', ')}</span>
            </div>
          </Reveal>

          {regionalDesks.length > 0 && (
            <Reveal className="desks" delay={0.2}>
              <p className="desks-k">{C.desks}</p>
              <ul>
                {regionalDesks.map(([city, mail]) => (
                  <li key={city}><a href={`mailto:${mail}`}>{city}</a></li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <Reveal className="form-card" delay={0.1} id="form">
          {state === 'sent' ? (
            <div className="form-done" role="status">
              <span className="done-ic"><I.Check width={28} height={28} /></span>
              <h3 className="h3">{C.doneTitle}</h3>
              <p className="body">{C.doneText}</p>
              <button className="btn btn-ghost" onClick={() => setState('idle')}>{C.another}</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="field-row">
                <label className="field">
                  <span>{C.name}</span>
                  <input name="name" required autoComplete="name" maxLength={120} />
                </label>
                <label className="field">
                  <span>{C.title}</span>
                  <input name="title" autoComplete="organization-title" maxLength={120} />
                </label>
              </div>
              <div className="field-row">
                <label className="field">
                  <span>{C.company}</span>
                  <input name="company" autoComplete="organization" maxLength={160} />
                </label>
                <label className="field">
                  <span>{C.phoneField}</span>
                  <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
                </label>
              </div>
              <label className="field">
                <span>{C.emailField}</span>
                <input name="email" type="email" required autoComplete="email" maxLength={160} />
              </label>
              <label className="field">
                <span>{C.interest}</span>
                <select name="interest" value={interest || interests[0]} onChange={(e) => setInterest(e.target.value)}>
                  {options.map((x) => <option key={x}>{x}</option>)}
                </select>
              </label>
              {format && (
                <label className="field">
                  <span>{C.format}</span>
                  <select name="program" value={format} onChange={(e) => setFormat(e.target.value)}>
                    {trainingFormats.map((x) => <option key={x.id}>{x.title}</option>)}
                  </select>
                </label>
              )}
              <label className="field">
                <span>{C.message}</span>
                <textarea name="message" rows={4} maxLength={3000} placeholder={C.messagePh} />
              </label>
              {/* honeypot */}
              <label className="hp" aria-hidden="true">
                Website <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <button className="btn btn-dark btn-block" disabled={state === 'sending'}>
                {state === 'sending' ? C.sending : <>{C.send} <I.Arrow className="flip" /></>}
              </button>
              {state === 'error' && (
                <p className="form-error" role="alert">
                  {C.error} <a href={`mailto:${contact.email}`}><bdi dir="ltr">{contact.email}</bdi></a>
                </p>
              )}
              <p className="form-note">{C.note}</p>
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
              {ui.footer.about}
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <p className="footer-k">{ui.footer.explore}</p>
            <a href={L('/')}>{ui.home}</a>
            {pages.map((n) => <a key={n.id} href={n.href}>{n.label}</a>)}
            <a href={contact.aiPmpUrl}>{ui.footer.aiPmp}</a>
            <a href="/files/GGGROUP_Company_Profile.pdf" target="_blank" rel="noopener">{ui.footer.profile}</a>
          </nav>
          <div className="footer-nav">
            <p className="footer-k">{ui.footer.reach}</p>
            <a href={`mailto:${contact.email}`}><bdi dir="ltr">{contact.email}</bdi></a>
            {contact.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`}><bdi dir="ltr">{p}</bdi></a>)}
            <span>{contact.address[1]}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {ui.footer.rights}</p>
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
export function MobileDock({ page }) {
  const landing = page === 'ai-pmp' ? landings.aiPmp : page === 'ai-sales' ? landings.aiSales : null;
  const isCoaching = page === 'coaching';
  const [show, setShow] = useState(false);
  useEffect(() => {
    // hide the bar while a form or a closing call-to-action is on screen
    const blockers = [document.getElementById('register'), document.getElementById('book'), document.getElementById('contact'), document.querySelector('.lp-closing-band'), document.querySelector('.cta-band')].filter(Boolean);
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      const formVisible = blockers.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < window.innerHeight * 0.8 && r.bottom > 120;
      });
      const start = landing || isCoaching ? -1 : window.innerHeight * 0.6;
      setShow(window.scrollY > start && !nearBottom && !formVisible);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [landing, isCoaching]);
  const t = show ? 0 : -1;
  return (
    <div className={`dock ${show ? 'is-on' : ''}`} aria-hidden={!show}>
      <a href={waLink()} target="_blank" rel="noopener" className="dock-wa" aria-label={ui.chatWhatsApp} tabIndex={t}>
        <I.WhatsApp width={22} height={22} />
      </a>
      {isCoaching ? (
        <a href="#book" className="dock-btn dock-gold dock-wide" tabIndex={t}>{coaching.cta}</a>
      ) : landing ? (
        <a href="#register" className="dock-btn dock-gold dock-wide" tabIndex={t}>
          {landing.status === 'interest' ? landingUi.registerInterest : landingUi.register}
          <span className="dock-price"><bdi>{landing.price}</bdi></span>
        </a>
      ) : (
        <>
          <a href={L('/contact/')} className="dock-btn dock-ghost" tabIndex={t}>{ui.dock.enquire}</a>
          <a href={contact.coachingUrl} className="dock-btn dock-gold" tabIndex={t}>{ui.dock.start}</a>
        </>
      )}
    </div>
  );
}
