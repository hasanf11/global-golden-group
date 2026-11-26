import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Reveal, SplitWords, Spotlight } from '../effects/primitives.jsx';
import DotGrid from '../effects/DotGrid.jsx';
import { LogoMark } from './Logo.jsx';
import * as I from './Icons.jsx';
import { validateForm } from '../effects/validate.js';
import { showToast } from '../effects/mailCopy.js';
import { contact, landingUi as L, stats, ui, isAr, L as loc, waLink } from '../data.js';

const ease = [0.22, 1, 0.36, 1];
const wa = (topic) => waLink(topic);

function Stars({ label }) {
  return (
    <span className="stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.1l-5.6 3 1.1-6.3L2.9 9.4l6.3-.9L12 2.8Z" />
        </svg>
      ))}
    </span>
  );
}

const fill = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');

// Whish payment instructions, number with copy button, and a WhatsApp receipt button.
function WhishPay({ p, name = '', light = false }) {
  const v = { amount: p.price, program: p.short, name };
  const digits = contact.whish.replace(/\s/g, '');
  const copy = () => {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(digits).then(() => showToast(`${L.numberCopied} ${contact.whish}`), () => showToast(contact.whish));
    else showToast(contact.whish);
  };
  const receipt = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent([fill(L.receiptMsg, v), name && fill(L.receiptName, v), L.receiptEnd].filter(Boolean).join(' '))}`;
  return (
    <div className={`whish ${light ? 'is-light' : ''}`}>
      <div className="whish-head">
        <span className="whish-badge">W</span>
        <div><p className="whish-title">{L.whishTitle}</p><p className="whish-lede">{L.whishLede}</p></div>
        <span className="whish-amount"><bdi>{p.price}</bdi></span>
      </div>
      <ol className="whish-steps">
        {L.whishSteps.map((s, i) => <li key={i}>{fill(s, v)}</li>)}
      </ol>
      <div className="whish-number">
        <span><small>{L.whishNumber}</small><bdi dir="ltr">{contact.whish}</bdi></span>
        <button type="button" className="whish-copy" onClick={copy}>{L.copy}</button>
      </div>
      <a className="btn btn-gold btn-block" href={receipt} target="_blank" rel="noopener"><I.WhatsApp /> {L.sendReceipt}</a>
    </div>
  );
}

function RegisterForm({ p }) {
  const [state, setState] = useState('idle');
  const [name, setName] = useState('');
  const interest = p.status === 'interest';
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);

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
      setName(String(fd.get('name') || ''));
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
        <h3 className="h3">{L.doneTitle}</h3>
        <p className="body">{L.doneText}</p>
        {p.payNow && <WhishPay p={p} name={name} light />}
        <a className="btn btn-ghost" href={wa(`${p.program} — ${isAr ? 'تسجيل' : 'registration'}`)} target="_blank" rel="noopener">
          <I.WhatsApp /> {L.ask}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <h3 className="h3 form-title">{interest ? L.formInterestTitle : L.formTitle}</h3>
      <p className="form-lede">{L.formLede}</p>
      <input type="hidden" name="program" value={p.program} />
      <input type="hidden" name="interest" value={p.program} />
      <div className="field-row">
        <label className="field"><span>{L.name}</span><input name="name" required autoComplete="name" maxLength={120} /></label>
        <label className="field"><span>{L.email}</span><input name="email" type="email" required autoComplete="email" maxLength={160} /></label>
      </div>
      <div className="field-row">
        <label className="field"><span>{L.phone}</span><input name="phone" type="tel" required autoComplete="tel" maxLength={40} /></label>
        <label className="field"><span>{L.country}</span><input name="country" required autoComplete="country-name" maxLength={120} /></label>
      </div>
      <label className="field"><span>{L.job}</span><input name="title" required autoComplete="organization-title" maxLength={120} /></label>
      <label className="field"><span>{L.topics}</span><textarea name="message" rows={3} maxLength={2000} /></label>
      <label className="hp" aria-hidden="true">Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="btn btn-gold btn-block" disabled={state === 'sending'}>
        {state === 'sending' ? L.sending : <>{L.submit} <I.Arrow className="flip" /></>}
      </button>
      {state === 'error' && (
        <p className="form-error" role="alert">
          {L.error} <a href={wa(p.program)} target="_blank" rel="noopener">WhatsApp</a> ·{' '}
          <a href={`mailto:${contact.email}`}><bdi dir="ltr">{contact.email}</bdi></a>
        </p>
      )}
    </form>
  );
}

export default function ProgramLanding({ p }) {
  const reduce = useReducedMotion();
  const rise = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 24, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, ease, delay: d },
  });
  const cta = p.status === 'interest' ? L.registerInterest : L.register;

  return (
    <div className="landing">
      {/* ---------- Hero ---------- */}
      <section className="lp-hero">
        <DotGrid />
        <div className="aipmp-glow" aria-hidden="true" />
        <div className="container lp-hero-grid">
          <div className="lp-hero-copy">
            <motion.nav className="crumbs crumbs-light" aria-label="Breadcrumb" {...rise(0)}>
              <a href={loc('/')}>{ui.home}</a><span aria-hidden="true">/</span>
              <a href={loc('/programs/')}>{ui.pageHeroes.programs.crumb}</a><span aria-hidden="true">/</span>
              <span aria-current="page" dir="ltr">{p.short}</span>
            </motion.nav>
            <motion.p className="eyebrow eyebrow-light" {...rise(0.05)}><span className="live-dot" /> {p.kicker}</motion.p>
            <motion.p className="lp-short gold-text" dir="ltr" {...rise(0.1)}>{p.short}</motion.p>
            <motion.h1 className="lp-title" {...rise(0.16)}>{p.title}</motion.h1>
            <motion.p className="lp-tagline" {...rise(0.22)}>{p.tagline}</motion.p>
            <motion.p className="lp-lede" {...rise(0.28)}>{p.lede}</motion.p>
            <motion.dl className="ai-facts lp-facts" {...rise(0.34)}>
              {p.facts.map(([k, v]) => <div key={v}><dt><bdi>{k}</bdi></dt><dd>{v}</dd></div>)}
            </motion.dl>
            <motion.div className="ai-actions" {...rise(0.4)}>
              <a href="#register" className="btn btn-gold">{cta} <I.Arrow className="flip" /></a>
              <a href={wa(p.program)} className="btn btn-outline-light" target="_blank" rel="noopener"><I.WhatsApp /> {L.ask}</a>
            </motion.div>
          </div>
          <motion.div
            className="lp-hero-media"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.15 }}
          >
            <div className="lp-photo"><img src={p.heroImg} alt="" fetchpriority="high" /></div>
            <div className="lp-price-chip">
              <span>{L.investment}</span>
              <strong><bdi>{p.price}</bdi></strong>
            </div>
            <div className="lp-format-chip"><span className="chip-dot" /> {p.format}</div>
          </motion.div>
        </div>
        <div className="container">
          <ul className="lp-badges">
            {p.badges.map((b) => <li key={b}><I.Check width={16} height={16} /> {b}</li>)}
          </ul>
        </div>
      </section>

      {/* ---------- Includes ---------- */}
      <section className="section lp-includes">
        <div className="container">
          <div className="section-head">
            <Reveal as="p" className="eyebrow">{p.short}</Reveal>
            <SplitWords as="h2" className="h2" text={p.includesTitle} accent={[]} />
          </div>
          <div className="lp-cards">
            {p.includes.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <Spotlight className="lp-card">
                  <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
          <Reveal className="lp-insight">
            <LogoMark size={36} />
            <p>{p.insight}</p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Tools ---------- */}
      <section className="section lp-tools">
        <div className="container lp-tools-grid">
          <div>
            <Reveal as="p" className="eyebrow">{L.toolkit}</Reveal>
            <SplitWords as="h2" className="h2" text={p.toolsTitle} accent={[]} />
            {p.templates.length > 0 && (
              <Reveal className="lp-templates" delay={0.1}>
                <p className="presence-k">{p.templatesTitle}</p>
                <ul>{p.templates.map((t) => <li key={t} dir="ltr">{t}</li>)}</ul>
              </Reveal>
            )}
          </div>
          <Reveal as="ul" className="lp-tool-list" delay={0.1}>
            {p.tools.map((t) => (
              <li key={t}><span className="cred-ic"><I.Check width={16} height={16} /></span>{t}</li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Instructor ---------- */}
      <section className="section lp-instructor">
        <div className="container lp-instructor-grid">
          <Reveal className="lp-instructor-photo">
            <img src="/media/people/joumana-studio.webp" alt={ui.founder.photoAlt} loading="lazy" />
          </Reveal>
          <div>
            <Reveal as="p" className="eyebrow">{L.instructor}</Reveal>
            <SplitWords as="h2" className="h2" text={ui.founder.title[0]} accent={ui.founder.title[1]} />
            <Reveal as="p" className="lp-role" delay={0.05}>{L.instructorRole}</Reveal>
            <Reveal as="p" className="lede" delay={0.1}>{L.instructorBio}</Reveal>
            <Reveal className="lp-mini-stats" delay={0.15}>
              {stats.map((s) => (
                <div key={s.label}>
                  <strong><bdi>{s.value.toLocaleString('en-US')}{s.suffix}</bdi></strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Audience ---------- */}
      <section className="section lp-audience">
        <div className="container">
          <div className="section-head center">
            <SplitWords as="h2" className="h2" text={p.audienceTitle} accent={[]} />
          </div>
          <Reveal as="ul" className="lp-audience-grid">
            {p.audience.map((a) => <li key={a}><I.Check width={18} height={18} /> {a}</li>)}
          </Reveal>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="section lp-testimonials">
        <div className="container">
          <div className="section-head center">
            <SplitWords as="h2" className="h2" text={L.testimonialsTitle} accent={[]} />
          </div>
          <div className="lp-testi-grid">
            {p.testimonials.map((t, i) => (
              <Reveal key={t.photo} delay={(i % 3) * 0.06}>
                <Spotlight as="figure" className="voice">
                  <Stars label={L.stars} />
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

      {/* ---------- Pricing + registration ---------- */}
      <section className="section lp-register" id="register">
        <div className="container lp-register-grid">
          <Reveal className="lp-price-card">
            <div className="aipmp-card">
              <div className="aipmp-card-inner">
                <p className="aipmp-tag">{p.format}</p>
                <p className="lp-price-k">{L.investment}</p>
                <p className="lp-price gold-text"><bdi>{p.price}</bdi></p>
                <p className="lp-price-note">{p.priceNote}</p>
                <ul className="aipmp-points">
                  {p.includes.map(([t]) => <li key={t}><I.Check width={18} height={18} /> {t}</li>)}
                </ul>
                {p.payNow ? <WhishPay p={p} /> : <p className="pay-note">{p.payment}</p>}
                <p className="lp-closing">{p.closing}</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="form-card lp-form" delay={0.1}>
            <RegisterForm p={p} />
          </Reveal>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section lp-faq">
        <div className="container lp-faq-inner">
          <div className="section-head center">
            <SplitWords as="h2" className="h2" text={L.faqTitle} accent={[]} />
          </div>
          <div className="faq">
            {p.faq.map(([q, a], i) => (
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
          <Reveal as="p" className="eyebrow eyebrow-light">{L.closingCta}</Reveal>
          <Reveal as="h2" className="h2 h2-light">{p.tagline}</Reveal>
          <Reveal className="ai-actions" delay={0.1}>
            <a href="#register" className="btn btn-gold">{cta} <I.Arrow className="flip" /></a>
            <a href={wa(p.program)} className="btn btn-outline-light" target="_blank" rel="noopener"><I.WhatsApp /> {L.ask}</a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
