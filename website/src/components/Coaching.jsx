import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Reveal, SplitWords, Spotlight } from '../effects/primitives.jsx';
import DotGrid from '../effects/DotGrid.jsx';
import * as I from './Icons.jsx';
import { validateForm } from '../effects/validate.js';
import { coaching as C, aiTestimonials, contact, landingUi, ui, L as loc } from '../data.js';

// One-to-one executive coaching landing page (/coaching/, /ar/coaching/).
// Shared as a link on WhatsApp/Instagram. The "book" buttons lead to a short
// qualifying form; the answers are emailed to the team and can be sent on WhatsApp.

const ease = [0.22, 1, 0.36, 1];
// Coaching quotes first, then the long-term participants' quotes for anyone not already shown.
const voices = [...C.testimonials, ...aiTestimonials.filter((t) => !C.testimonials.some((c) => c.photo === t.photo))];

const waTo = (text) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

function Stars() {
  return (
    <span className="stars" role="img" aria-label={landingUi.stars}>
      {[0, 1, 2, 3, 4].map((k) => (
        <svg key={k} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.1l-5.6 3 1.1-6.3L2.9 9.4l6.3-.9L12 2.8Z" />
        </svg>
      ))}
    </span>
  );
}

function QualifyForm() {
  const [state, setState] = useState('idle');
  const [summary, setSummary] = useState('');
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!validateForm(form)) return;
    const fd = new FormData(form);
    const get = (k) => String(fd.get(k) || '').trim();
    // Same text goes to Dr. Joumana's WhatsApp: opened straight away (from the click, so it is
    // not blocked as a pop-up) and offered again on the thank-you screen.
    const text = [
      C.waIntro,
      `${C.fName}: ${get('name')}`,
      `${C.fRole}: ${get('title')}${get('company') ? ' — ' + get('company') : ''}`,
      `${C.fPath}: ${get('program').replace(/^[^:]*:\s*/, '')}`,
      `${C.fCountry}: ${get('country')}`,
      `${C.fChallenge}: ${get('interest')}`,
      get('message') ? `${C.fGoal.replace(/\s*\(.*\)$/, '')}: ${get('message')}` : '',
      `${C.fPhone}: ${get('phone')}`,
    ].filter(Boolean).join('\n');
    setSummary(text);
    window.open(waTo(text), '_blank', 'noopener');
    setState('sending');
    try {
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

  if (state === 'sent') {
    return (
      <div className="form-done" role="status">
        <span className="done-ic"><I.Check width={28} height={28} /></span>
        <h3 className="h3">{C.doneTitle}</h3>
        <p className="body">{C.doneText}</p>
        <div className="ai-actions co-done-actions">
          {C.calendly && (
            <a className="btn btn-gold" href={C.calendly} target="_blank" rel="noopener">{C.doneBook} <I.Arrow className="flip" /></a>
          )}
          <a className="btn btn-dark" href={waTo(summary)} target="_blank" rel="noopener"><I.WhatsApp /> {C.doneWa}</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <h3 className="h3 form-title">{C.formTitle}</h3>
      <p className="form-lede">{C.formLede}</p>

      <div className="field-row">
        <label className="field"><span>{C.fName}</span><input name="name" required autoComplete="name" maxLength={120} /></label>
        <label className="field"><span>{C.fPhone}</span><input name="phone" type="tel" required autoComplete="tel" maxLength={40} /></label>
      </div>
      <div className="field-row">
        <label className="field"><span>{C.fEmail}</span><input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
        <label className="field"><span>{C.fCountry}</span><input name="country" required autoComplete="country-name" maxLength={120} /></label>
      </div>
      <div className="field-row">
        <label className="field"><span>{C.fRole}</span><input name="title" required autoComplete="organization-title" maxLength={120} /></label>
        <label className="field"><span>{C.fCompany}</span><input name="company" autoComplete="organization" maxLength={160} /></label>
      </div>
      <label className="field">
        <span>{C.fPath}</span>
        <select name="program" required defaultValue="">
          <option value="" disabled>{C.fChoose}</option>
          {C.paths.map(([p]) => <option key={p} value={`${C.program}: ${p}`}>{p}</option>)}
          <option value={`${C.program}: ${C.fPathUnsure}`}>{C.fPathUnsure}</option>
        </select>
      </label>
      <label className="field">
        <span>{C.fChallenge}</span>
        <select name="interest" required defaultValue="">
          <option value="" disabled>{C.fChoose}</option>
          {C.challenges.map((c) => <option key={c} value={c.replace(/\.$/, '')}>{c.replace(/\.$/, '')}</option>)}
          <option value={C.fChallengeOther}>{C.fChallengeOther}</option>
        </select>
      </label>
      <label className="field"><span>{C.fGoal}</span><textarea name="message" rows={3} maxLength={2000} /></label>
      <label className="hp" aria-hidden="true">Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="btn btn-gold btn-block" disabled={state === 'sending'}>
        {state === 'sending' ? C.sending : <>{C.submit} <I.Arrow className="flip" /></>}
      </button>
      <p className="co-limited">{C.limited}</p>
      {state === 'error' && (
        <p className="form-error" role="alert">
          {C.error} <a href={waTo(summary || C.waIntro)} target="_blank" rel="noopener">WhatsApp</a> ·{' '}
          <a href={`mailto:${contact.email}`}><bdi dir="ltr">{contact.email}</bdi></a>
        </p>
      )}
    </form>
  );
}

export default function Coaching() {
  const reduce = useReducedMotion();
  const rise = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 24, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, ease, delay: d },
  });

  return (
    <div className="landing coaching">
      {/* ---------- Hero ---------- */}
      <section className="lp-hero">
        <DotGrid />
        <div className="aipmp-glow" aria-hidden="true" />
        <div className="container lp-hero-grid">
          <div className="lp-hero-copy">
            <motion.nav className="crumbs crumbs-light" aria-label="Breadcrumb" {...rise(0)}>
              <a href={loc('/')}>{ui.home}</a><span aria-hidden="true">/</span>
              <span aria-current="page">{C.crumb}</span>
            </motion.nav>
            <motion.p className="eyebrow eyebrow-light" {...rise(0.05)}><span className="live-dot" /> {C.kicker}</motion.p>
            <motion.h1 className="lp-title co-title" {...rise(0.12)}>{C.title}</motion.h1>
            <motion.p className="lp-lede" {...rise(0.2)}>{C.lede}</motion.p>
            <motion.dl className="ai-facts lp-facts co-facts" {...rise(0.28)}>
              {C.stats.map(([k, v]) => <div key={v}><dt><bdi>{k}</bdi></dt><dd>{v}</dd></div>)}
            </motion.dl>
            <motion.div className="ai-actions" {...rise(0.36)}>
              <a href="#book" className="btn btn-gold">{C.cta} <I.Arrow className="flip" /></a>
            </motion.div>
            <motion.p className="co-offer-note" {...rise(0.4)}>{C.offerNote}</motion.p>
          </div>
          <motion.div
            className="lp-hero-media"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.15 }}
          >
            <div className="lp-photo"><img src={C.heroImg} alt={C.name} fetchpriority="high" /></div>
            <div className="lp-format-chip co-name-chip"><strong>{C.name}</strong><span>{C.nameRole}</span></div>
          </motion.div>
        </div>
      </section>

      {/* ---------- Offer ---------- */}
      <section className="section co-offer-section">
        <div className="container">
          <Reveal className="co-offer">
            <div>
              <h2 className="h3">{C.offerTitle}</h2>
              <p>{C.offerNote}</p>
            </div>
            <a href="#book" className="btn btn-dark">{C.cta} <I.Arrow className="flip" /></a>
          </Reveal>
        </div>
      </section>

      {/* ---------- What coaching is ---------- */}
      <section className="section co-what" id="what">
        <div className="container co-what-grid">
          <div>
            <SplitWords as="h2" className="h2" text={C.whatTitle} accent={[]} />
            <Reveal as="p" className="lede" delay={0.08}>{C.what}</Reveal>
          </div>
          <Reveal className="co-what-card" delay={0.12}>
            <p className="co-what-k">{C.whatHow}</p>
            <ul className="co-challenge-list co-what-list">
              {C.whatPoints.map((c) => <li key={c}><span className="cred-ic"><I.Check width={16} height={16} /></span>{c}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- Coaching paths ---------- */}
      <section className="section services co-paths" id="paths">
        <div className="container">
          <div className="section-head">
            <SplitWords as="h2" className="h2" text={C.pathsTitle} accent={[]} />
          </div>
          <div className="services-grid co-paths-grid">
            {C.paths.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <Spotlight className="service">
                  <span className="service-num">0{i + 1}</span>
                  <h3 className="service-title">{t}</h3>
                  <p className="service-text">{d}</p>
                  <a className="service-link" href="#book">{C.cta} <I.Arrow className="flip" width={16} height={16} /></a>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works + outcomes ---------- */}
      <section className="section process co-how" id="how">
        <div className="container">
          <div className="section-head center">
            <SplitWords as="h2" className="h2" text={C.howTitle} accent={[]} />
          </div>
          <ol className="steps">
            {C.how.map(([t, d], i) => (
              <Reveal as="li" key={t} className="step" delay={i * 0.08}>
                <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="co-outcomes">
            <p className="co-what-k">{C.outcomesTitle}</p>
            <ul className="value-chips">{C.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
            <p className="co-outcomes-note">{C.outcomesNote}</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="section lp-instructor">
        <div className="container lp-instructor-grid">
          <Reveal className="lp-instructor-photo">
            <img src="/media/people/joumana-studio.webp" alt={ui.founder.photoAlt} loading="lazy" />
          </Reveal>
          <div>
            <SplitWords as="h2" className="h2" text={C.aboutTitle} accent={[]} />
            {C.about.map((p, i) => <Reveal key={i} as="p" className={i ? 'body co-about' : 'lede co-about'} delay={0.05 + i * 0.05}>{p}</Reveal>)}
          </div>
        </div>
      </section>

      {/* ---------- Challenges ---------- */}
      <section className="section co-challenges">
        <div className="container">
          <div className="section-head center">
            <SplitWords as="h2" className="h2" text={C.challengesTitle} accent={[]} />
          </div>
          <Reveal as="ul" className="co-challenge-list">
            {C.challenges.map((c) => <li key={c}><span className="cred-ic"><I.Check width={16} height={16} /></span>{c}</li>)}
          </Reveal>
        </div>
      </section>

      {/* ---------- What you get ---------- */}
      <section className="section lp-includes">
        <div className="container">
          <div className="section-head">
            <SplitWords as="h2" className="h2" text={C.getTitle} accent={[]} />
          </div>
          <div className="lp-cards co-cards">
            {C.get.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <Spotlight className="lp-card">
                  <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section lp-testimonials">
        <div className="container">
          <div className="section-head center">
            <SplitWords as="h2" className="h2" text={C.testimonialsTitle} accent={[]} />
          </div>
          <div className="lp-testi-grid co-testi-grid">
            {voices.map((t, i) => (
              <Reveal key={t.photo} delay={(i % 4) * 0.06}>
                <Spotlight as="figure" className="voice">
                  <Stars />
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <img src={`/media/people/${t.photo}.webp`} alt="" loading="lazy" width="48" height="48" />
                    <span><strong>{t.name}</strong>{t.role}</span>
                  </figcaption>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Booking form ---------- */}
      <section className="section lp-register" id="book">
        <div className="container co-book">
          <Reveal className="form-card lp-form">
            <QualifyForm />
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section lp-faq">
        <div className="container lp-faq-inner">
          <div className="section-head center">
            <SplitWords as="h2" className="h2" text={C.faqTitle} accent={[]} />
          </div>
          <div className="faq">
            {C.faq.map(([q, a], i) => (
              <Reveal key={q} delay={Math.min(i, 4) * 0.04}>
                <details className="faq-item" open={i === 0}>
                  <summary><span>{q}</span><I.Plus className="track-ic" width={20} height={20} /></summary>
                  <p>{a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Closing ---------- */}
      <section className="lp-closing-band">
        <DotGrid />
        <div className="container lp-closing-inner">
          <Reveal as="h2" className="h2 h2-light">{C.title}</Reveal>
          <Reveal className="ai-actions" delay={0.1}>
            <a href="#book" className="btn btn-gold">{C.cta} <I.Arrow className="flip" /></a>
          </Reveal>
          <Reveal as="p" className="co-limited co-limited-light" delay={0.15}>{C.limited}</Reveal>
        </div>
      </section>
    </div>
  );
}
