import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Reveal, SplitWords, CountUp, Spotlight, Loop } from '../effects/primitives.jsx';
import DotGrid from '../effects/DotGrid.jsx';
import { LogoMark } from './Logo.jsx';
import * as I from './Icons.jsx';
import {
  stats, founderHighlights, credentials, values, tiers, courses, diplomas, tracks, services, methods,
  testimonials, aiTestimonials, gallery, gallery2, events, reels, reelPlaceholders, presence, contact,
  aiPmp, aiSales, clientLogos,
} from '../data.js';

export const enquire = (what) => {
  window.location.href = `/contact/?interest=${encodeURIComponent(what)}#form`;
};
const wa = (text) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

function Head({ eyebrow, title, accent, lede, center, split, light, children }) {
  return (
    <div className={`section-head ${center ? 'center' : ''} ${split ? 'split' : ''}`}>
      <div>
        <Reveal as="p" className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</Reveal>
        <SplitWords as="h2" className={`h2 ${light ? 'h2-light' : ''}`} text={title} accent={accent} />
        {!split && lede && <Reveal as="p" className={`lede ${light ? 'lede-light' : ''}`} delay={0.1}>{lede}</Reveal>}
      </div>
      {split && (
        <Reveal delay={0.1} className="split-side">
          {lede && <p className="lede">{lede}</p>}
          {children}
        </Reveal>
      )}
    </div>
  );
}

function MoreLink({ href, children }) {
  return (
    <a href={href} className="more-link">
      {children} <I.Arrow width={18} height={18} />
    </a>
  );
}

/* ---------- Stats ---------- */
export function Stats() {
  return (
    <section className="stats" aria-label="Global Golden Group in numbers">
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="stat">
            <div className="stat-num"><CountUp to={s.value} suffix={s.suffix} /></div>
            <p className="stat-label">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Founder (home teaser + about page) ---------- */
export function Founder({ full = false }) {
  return (
    <section className="section about" id="founder">
      <div className="container about-grid">
        <Reveal className="about-media">
          <div className="about-photo">
            <img src="/media/people/joumana-executive.webp" alt="Dr. Joumana Fakih" loading="lazy" width="640" height="877" />
          </div>
          <div className="about-photo-2">
            <img src="/media/people/joumana-speaking.webp" alt="Dr. Joumana Fakih speaking about AI in business" loading="lazy" width="638" height="739" />
          </div>
          <div className="about-badge">
            <LogoMark size={30} />
            <span><strong>$50M+</strong> revenue growth delivered for clients</span>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal as="p" className="eyebrow">The Founder</Reveal>
          <SplitWords as="h2" className="h2" text="Dr. Joumana Fakih" accent={[2]} />
          <Reveal as="p" className="lede" delay={0.1}>
            Business development and AI strategy expert. Over 23 years she has helped companies achieve more
            than $50 million in revenue growth, brought struggling businesses back to profitability, and
            supported 120+ entrepreneurs in launching and growing successful ventures.
          </Reveal>
          {full && (
            <Reveal as="p" className="body" delay={0.15}>
              She studied Business and Leadership at Harvard University and Human Resources Management at the
              American University of Beirut, holds a PhD in Human Resources &amp; Organization Development, and
              is an ATD Certified Master Coach. Her programs have trained more than 20,000 leaders and
              professionals across 30 sectors — for corporates, governments and international organizations.
            </Reveal>
          )}
          <Reveal as="ul" className="cred-list" delay={0.2}>
            {credentials.map((c) => (
              <li key={c}>
                <span className="cred-ic"><I.Check width={16} height={16} /></span>
                {c}
              </li>
            ))}
          </Reveal>
          {full ? (
            <Reveal as="blockquote" className="founder-quote" delay={0.25}>
              <p>
                “As you progress, old ideas and perspectives die off. While as new powers are unleashed,
                you are initiated into higher levels of seeing the world.”
              </p>
              <cite>— Joumana Fakih, Founder &amp; CEO</cite>
            </Reveal>
          ) : (
            <Reveal delay={0.25}><MoreLink href="/about/">Meet Dr. Joumana</MoreLink></Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section className="highlights">
      <div className="container highlights-grid">
        {founderHighlights.map((h, i) => (
          <Reveal key={h.k} className="highlight" delay={i * 0.08}>
            <p className="highlight-k gold-text">{h.k}</p>
            <p className="highlight-v">{h.v}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Beliefs() {
  return (
    <section className="section beliefs-section">
      <div className="container">
        <Head eyebrow="What we believe" title="Work to make a life, not just a living" accent={[5, 6, 7]} center />
        <div className="beliefs">
          <Reveal className="belief">
            <p className="belief-k">Vision</p>
            <p className="belief-v">Create a world where people work to make a life, not just a living.</p>
          </Reveal>
          <Reveal className="belief" delay={0.08}>
            <p className="belief-k">Mission</p>
            <p className="belief-v">Empower people around the world to fulfill dreams by powering on their full potential.</p>
          </Reveal>
          <Reveal className="belief belief-values" delay={0.16}>
            <p className="belief-k">Values</p>
            <ul className="value-chips">{values.map((v) => <li key={v}>{v}</li>)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- AI programs (dark) ---------- */
export function AiPrograms({ detailed = false }) {
  return (
    <section className="aipmp" id="ai">
      <DotGrid />
      <div className="aipmp-glow" aria-hidden="true" />
      <div className="container">
        <Head
          light
          eyebrow={<><span className="live-dot" /> AI programs · Now enrolling</>}
          title="Lead with AI, not behind it"
          accent={[2, 3]}
          lede="Practical, Arabic-language programs that show managers exactly how to use AI in their daily work — with ready-made tools, templates and a certificate from Global Golden Group."
        />
        <div className="ai-cards">
          <Reveal className="ai-card-wrap">
            <div className="aipmp-card">
              <div className="aipmp-card-inner">
                <div className="aipmp-card-top">
                  <span className="aipmp-tag">Self-paced · Certificate</span>
                  <span className="ai-price">{aiPmp.price}</span>
                </div>
                <p className="ai-short gold-text">{aiPmp.short}</p>
                <h3 className="ai-title">{aiPmp.title}</h3>
                <p className="ai-lede">{aiPmp.lede}</p>
                <dl className="ai-facts">
                  {aiPmp.facts.map(([k, v]) => <div key={v}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <div className="ai-actions">
                  <a href={contact.aiPmpUrl} className="btn btn-gold">Start learning <I.Arrow /></a>
                  <a href={wa('Hello, I would like more information about the AI-PMP program.')} className="btn btn-outline-light" target="_blank" rel="noopener"><I.WhatsApp /> Ask</a>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal className="ai-card-wrap" delay={0.1}>
            <div className="aipmp-card is-quiet">
              <div className="aipmp-card-inner">
                <div className="aipmp-card-top">
                  <span className="aipmp-tag">Live on Zoom · Limited seats</span>
                </div>
                <p className="ai-short gold-text">{aiSales.short}</p>
                <h3 className="ai-title">{aiSales.title}</h3>
                <p className="ai-lede">{aiSales.lede}</p>
                <dl className="ai-facts">
                  {aiSales.facts.map(([k, v]) => <div key={v}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <div className="ai-actions">
                  <a href={wa('Hello, I would like to join the next AI in Sales Strategy & Market Intelligence bootcamp.')} className="btn btn-gold" target="_blank" rel="noopener">Join the next cohort <I.Arrow /></a>
                  <a href={contact.aiSalesUrl} className="btn btn-outline-light">Details</a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {detailed && (
          <div className="ai-detail">
            <Reveal className="ai-detail-col">
              <h3 className="h3 h3-light">What you get with AI-PMP</h3>
              <ul className="aipmp-points">
                {aiPmp.includes.map((x) => <li key={x}><I.Check width={18} height={18} /> {x}</li>)}
              </ul>
            </Reveal>
            <Reveal className="ai-detail-col" delay={0.1}>
              <h3 className="h3 h3-light">Who it’s for</h3>
              <ul className="ai-audience">
                {aiPmp.audience.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <h3 className="h3 h3-light ai-sub">In the sales bootcamp you learn to</h3>
              <ul className="aipmp-points">
                {aiSales.learn.map((x) => <li key={x}><I.Check width={18} height={18} /> {x}</li>)}
              </ul>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- Programs teaser (home) ---------- */
export function ProgramsTeaser() {
  const items = [
    { k: 'AI programs', t: 'AI-PMP & AI in Sales', d: 'Use AI to plan, decide and sell — with ready templates and prompts.', href: '/programs/#ai', img: '/media/events/c21.webp' },
    { k: 'Signature diploma', t: 'Strategic Business & Leadership', d: 'Bronze, Silver and Golden award certificates — from manager to consultant.', href: '/programs/#signature', img: '/media/events/c34.webp' },
    { k: 'Certifications', t: '100+ accredited courses', d: 'Leadership, HR, project management, quality, finance, HSE and more.', href: '/programs/#catalog', img: '/media/gallery/workshop-3.webp' },
  ];
  return (
    <section className="section teaser">
      <div className="container">
        <Head eyebrow="Programs" title="Programs that move organizations forward" accent={[4]} split
          lede="Delivered in Arabic and English — in the classroom, live online, self-paced, or on-site for your team.">
          <MoreLink href="/programs/">All programs</MoreLink>
        </Head>
        <div className="teaser-grid">
          {items.map((x, i) => (
            <Reveal key={x.t} delay={i * 0.08}>
              <a href={x.href} className="teaser-card">
                <div className="teaser-img"><img src={x.img} alt="" loading="lazy" /></div>
                <div className="teaser-body">
                  <span className="course-tag">{x.k}</span>
                  <h3 className="course-title">{x.t}</h3>
                  <p className="course-sum">{x.d}</p>
                  <span className="course-more">Explore <I.Arrow width={16} height={16} /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Signature diploma ---------- */
export function Signature() {
  return (
    <section className="section signature" id="signature">
      <div className="container">
        <Head center eyebrow="Our signature program" title="Strategic Business & Leadership Diploma" accent={[3, 4]}
          lede="An advanced program in core business, management and leadership skills — designed so that what you learn on Monday is implemented on the job by Tuesday. Three levels of certification." />
        <div className="tiers">
          {tiers.map((t, i) => (
            <Reveal key={t.level} delay={i * 0.1} className="tier-wrap">
              <Spotlight className={`tier tier-${t.tone}`}>
                <div className="tier-medal" aria-hidden="true"><span>{t.level[0]}</span></div>
                <p className="tier-award">{t.award}</p>
                <h3 className="tier-title">{t.title}</h3>
                <ul className="tier-modules">
                  {t.modules.map(([code, name, abbr]) => (
                    <li key={code}>
                      <span className="mod-code">{code}</span>
                      <span className="mod-name">{name} <span className="mod-abbr">({abbr})</span></span>
                      <span className="mod-hrs">16 hrs</span>
                    </li>
                  ))}
                </ul>
                <div className="tier-foot">
                  <span>{t.modules.length * 16} training hours</span>
                  <button className="link-btn" onClick={() => enquire(`Strategic Business & Leadership Diploma — ${t.level}`)}>
                    Enquire <I.Arrow width={16} height={16} />
                  </button>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Programs catalog ---------- */
export function Programs({ onOpenCourse }) {
  const [q, setQ] = useState('');
  const total = tracks.reduce((n, t) => n + t.items.length, 0);
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return tracks;
    return tracks
      .map((t) => ({ ...t, items: t.items.filter((x) => x.toLowerCase().includes(s) || t.name.toLowerCase().includes(s)) }))
      .filter((t) => t.items.length);
  }, [q]);

  return (
    <section className="section programs" id="catalog">
      <div className="container">
        <Head eyebrow="Certificate programs" title="Courses led by Dr. Joumana" accent={[3, 4]}
          lede="Internationally accredited certificates, taught in Arabic and English. Tap a course for its full outline." />
        <div className="course-grid">
          {courses.map((c, i) => (
            <Reveal key={c.id} delay={(i % 4) * 0.06}>
              <Spotlight as="button" className="course-card" onClick={() => onOpenCourse(c)} aria-haspopup="dialog">
                <span className="course-tag">{c.tag}</span>
                <h3 className="course-title">{c.title}</h3>
                <p className="course-sum">{c.summary}</p>
                <span className="course-foot">
                  <span>{c.hours} hrs · Certificate</span>
                  <span className="course-more">View program <I.Arrow width={16} height={16} /></span>
                </span>
              </Spotlight>
            </Reveal>
          ))}
        </div>

        <div className="catalog">
          <Reveal className="catalog-col">
            <h3 className="h3">Professional diplomas</h3>
            <ul className="diploma-list">
              {diplomas.map((d) => (
                <li key={d}><LogoMark size={18} frame={false} /> {d} <span className="muted">Diploma</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="catalog-col catalog-tracks" delay={0.1}>
            <div className="tracks-head">
              <h3 className="h3">Certification tracks <span className="muted">· {total} courses</span></h3>
              <label className="search">
                <I.Search width={18} height={18} />
                <input type="search" placeholder="Search a course…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search certification courses" />
              </label>
            </div>
            <div className="tracks">
              {filtered.map((t) => (
                <details key={t.code} className="track" open={!!q.trim()}>
                  <summary>
                    <span className="track-code">{t.code}</span>
                    <span className="track-name">{t.name}</span>
                    <span className="track-count">{t.items.length}</span>
                    <I.Plus className="track-ic" width={18} height={18} />
                  </summary>
                  <ul>{t.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </details>
              ))}
              {!filtered.length && <p className="muted">No course matches “{q}”. Ask us — we design tailored programs too.</p>}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Course sheet ---------- */
export function CourseSheet({ course, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!course) return;
    const prev = document.activeElement;
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [course, onClose]);

  return (
    <AnimatePresence>
      {course && (
        <motion.div className="sheet-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: '100%', opacity: 0.6 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '100%', opacity: 0.6 }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
          >
            <div className="sheet-handle" aria-hidden="true" />
            <button ref={closeRef} className="icon-btn sheet-close" onClick={onClose} aria-label="Close"><I.Close /></button>
            <div className="sheet-body">
              <p className="eyebrow">{course.tag} · {course.hours} hrs · Arabic &amp; English</p>
              <h2 id="sheet-title" className="h2 sheet-title">{course.title}</h2>
              <p className="lede">{course.aim}</p>
              <div className="sheet-cols">
                <div>
                  <h3 className="h4">What you will be able to do</h3>
                  <ul className="check-list">{course.outcomes.map((o) => <li key={o}><I.Check width={16} height={16} />{o}</li>)}</ul>
                </div>
                <div>
                  <h3 className="h4">Course content</h3>
                  <ul className="dash-list">{course.content.map((o) => <li key={o}>{o}</li>)}</ul>
                </div>
              </div>
              <div className="sheet-method">
                <h3 className="h4">How you learn</h3>
                <p>{course.method}</p>
              </div>
            </div>
            <div className="sheet-actions">
              <button className="btn btn-dark" onClick={() => enquire(course.title)}>Enquire about this program <I.Arrow /></button>
              <a className="btn btn-ghost" href={wa(`Hello, I'm interested in the "${course.title}" program.`)} target="_blank" rel="noopener"><I.WhatsApp /> WhatsApp</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Consulting ---------- */
export function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <Head eyebrow="What we do" title="Beyond training: we build stronger organizations" accent={[5, 6]} split
          lede="Sole trader, family business, corporate, cooperative or public institution — our team works for one purpose: your success." />
        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <Spotlight className="service">
                <span className="service-num">0{i + 1}</span>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-text">{s.text}</p>
                <ul className="service-points">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    ['Diagnose', 'We study your organization, people and numbers to find what really limits growth.'],
    ['Design', 'A clear plan: structure, processes, KPIs and the capabilities your team needs.'],
    ['Deliver', 'Training, coaching and hands-on implementation alongside your leaders.'],
    ['Measure', 'We track results against the goals we set together — and adjust.'],
  ];
  return (
    <section className="section process">
      <div className="container">
        <Head center eyebrow="How we work" title="From diagnosis to measurable results" accent={[3, 4]} />
        <ol className="steps">
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} className="step" delay={i * 0.08}>
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Methods() {
  return (
    <section className="section methods" id="methods">
      <div className="container">
        <Head center eyebrow="Learning methods" title="Learning that fits how leaders work" accent={[4, 5]} />
      </div>
      <div className="methods-scroller">
        {methods.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.06} className="method">
            <div className="method-img"><img src={`/media/methods/${m.img}.webp`} alt="" loading="lazy" /></div>
            <div className="method-body">
              <span className="method-num">0{i + 1}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Impact ---------- */
export function ImpactStrip() {
  const row = [...events.slice(0, 6), ...gallery.slice(0, 4)];
  return (
    <section className="section impact impact-strip">
      <div className="container">
        <Head eyebrow="Impact" title="In the room with leaders across the region" accent={[3]} split>
          <MoreLink href="/impact/">See our impact</MoreLink>
        </Head>
      </div>
      <Loop speed={60}>
        {row.map((g) => (
          <figure key={g.src} className="shot">
            <img src={`/media/${events.includes(g) ? 'events' : 'gallery'}/${g.src}.webp`} alt={g.place} loading="lazy" />
            <figcaption>{g.place}</figcaption>
          </figure>
        ))}
      </Loop>
    </section>
  );
}

export function Gallery() {
  const all = [
    ...events.map((e) => ({ ...e, dir: 'events' })),
    ...gallery.map((e) => ({ ...e, dir: 'gallery' })),
    ...gallery2.map((e) => ({ ...e, dir: 'gallery' })),
  ].slice(0, 20);
  return (
    <section className="section gallery-section">
      <div className="container">
        <Head eyebrow="Gallery" title="Moments from our programs" accent={[2]} split>
          <div className="presence">
            <p className="presence-k">Where we work</p>
            <ul>{presence.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </Head>
        <div className="masonry">
          {all.map((g, i) => (
            <Reveal key={g.dir + g.src} className="masonry-item" delay={(i % 3) * 0.05}>
              <figure className="shot shot-free">
                <img src={`/media/${g.dir}/${g.src}.webp`} alt={g.place} loading="lazy" />
                <figcaption>{g.place}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClientsWall() {
  return (
    <section className="section clients">
      <div className="container">
        <Head center eyebrow="Clients" title="Governments, international organizations and companies" accent={[2, 3]}
          lede="A selection of the institutions that have trusted Global Golden Group with their people." />
        <Reveal className="clients-grid">
          {clientLogos.map((l) => (
            <div key={l} className="client"><img src={`/media/clients/${l}.webp`} alt="" loading="lazy" width="142" height="142" /></div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n]);
  const t = testimonials[i];
  return (
    <section className="section testimonials" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="container testi-inner">
        <Reveal as="p" className="eyebrow center">What leaders say</Reveal>
        <div className="testi-stage" aria-live="polite">
          <span className="testi-mark" aria-hidden="true">“</span>
          <AnimatePresence mode="wait">
            <motion.figure key={i} className="testi"
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <blockquote>{t.quote}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="testi-nav">
          <button className="icon-btn" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous testimonial"><I.Left /></button>
          <div className="testi-dots">
            {testimonials.map((x, k) => (
              <button key={x.name} className={k === i ? 'is-on' : ''} onClick={() => setI(k)} aria-label={`Testimonial from ${x.name}`} />
            ))}
          </div>
          <button className="icon-btn" onClick={() => setI((i + 1) % n)} aria-label="Next testimonial"><I.Right /></button>
        </div>
      </div>
    </section>
  );
}

export function Voices() {
  return (
    <section className="section voices">
      <div className="container">
        <Head eyebrow="AI program participants" title="Results our participants report" accent={[1]} />
        <div className="voices-grid">
          {aiTestimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <Spotlight as="figure" className="voice">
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
  );
}

/* ---------- Reels ---------- */
function ReelVideo({ r }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.6 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <div className="reel">
      <video ref={ref} src={`/media/reels/${r.video}`} poster={r.poster ? `/media/reels/${r.poster}` : undefined} muted={muted} loop playsInline preload="metadata" />
      <button className="reel-sound" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'}>
        {muted ? <I.Mute width={18} height={18} /> : <I.Sound width={18} height={18} />}
      </button>
      <div className="reel-cap">{r.title}</div>
    </div>
  );
}

export function Reels() {
  const has = reels.length > 0;
  return (
    <section className="section reels" id="watch">
      <div className="container">
        <Head eyebrow="Watch & learn" title="Leadership insights from Dr. Joumana" accent={[3, 4]} split
          lede="Short, practical lessons on leadership, AI and business growth — every week on Instagram.">
          <a href={contact.instagramFounder} target="_blank" rel="noopener" className="btn btn-ghost"><I.Instagram /> @dr.joumanafakih</a>
        </Head>
      </div>
      <div className="reels-row">
        {has
          ? reels.map((r) => <ReelVideo key={r.video} r={r} />)
          : reelPlaceholders.map((r, i) => (
              <Reveal key={r.poster} delay={i * 0.06} className="reel-wrap">
                <a className="reel reel-link" href={contact.instagramFounder} target="_blank" rel="noopener">
                  <img src={`/media/${r.poster}.webp`} alt="" loading="lazy" />
                  <span className="reel-play"><I.Play width={22} height={22} /></span>
                  <span className="reel-cap">{r.title}<small>More on Instagram</small></span>
                </a>
              </Reveal>
            ))}
      </div>
    </section>
  );
}

/* ---------- Membership ---------- */
export function Membership() {
  return (
    <section className="section membership">
      <div className="container">
        <Reveal className="member-card">
          <div className="member-copy">
            <p className="eyebrow">International Professional Membership</p>
            <h2 className="h2">Join a global community of professionals from 50+ countries</h2>
            <p className="body">
              Our consultants, trainers and members are talent-development managers, instructional designers,
              performance consultants, coaches and leaders — in organizations of every size and sector.
            </p>
          </div>
          <ul className="member-perks">
            <li><I.Check width={18} height={18} /> Practical resources and cutting-edge research</li>
            <li><I.Check width={18} height={18} /> Network with peers from around the world</li>
            <li><I.Check width={18} height={18} /> Member rates on programs, certifications and conferences</li>
            <li><I.Check width={18} height={18} /> Bronze, Silver and Golden membership levels</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Closing CTA ---------- */
export function CtaBand({ title = 'Ready to develop your leaders?', text = 'Tell us about your team and goals — we’ll recommend the right program or engagement within one business day.' }) {
  return (
    <section className="cta-band">
      <div className="container">
        <Reveal className="cta-card">
          <div>
            <h2 className="h2">{title}</h2>
            <p className="lede">{text}</p>
          </div>
          <div className="cta-actions">
            <a href="/contact/" className="btn btn-dark">Book a consultation <I.Arrow /></a>
            <a href={`https://wa.me/${contact.whatsapp}`} className="btn btn-ghost" target="_blank" rel="noopener"><I.WhatsApp /> WhatsApp</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
