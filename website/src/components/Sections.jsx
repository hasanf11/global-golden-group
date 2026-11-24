import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Reveal, SplitWords, CountUp, Spotlight, Loop } from '../effects/primitives.jsx';
import DotGrid from '../effects/DotGrid.jsx';
import { LogoMark } from './Logo.jsx';
import * as I from './Icons.jsx';
import {
  stats, credentials, values, tiers, courses, diplomas, tracks, services, methods,
  testimonials, gallery, gallery2, reels, reelPlaceholders, presence, contact,
} from '../data.js';

/* ---------- Stats ---------- */
export function Stats() {
  return (
    <section className="stats" aria-label="Global Golden Group in numbers">
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="stat">
            <div className="stat-num">
              <CountUp to={s.value} suffix={s.suffix} />
            </div>
            <p className="stat-label">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- About / Founder ---------- */
export function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <Reveal className="about-media">
          <div className="about-photo">
            <img src="/media/people/joumana-desk.webp" alt="Dr. Joumana Fakih at her desk" loading="lazy" width="789" height="526" />
          </div>
          <div className="about-photo-2">
            <img src="/media/gallery/presenting.webp" alt="Dr. Joumana Fakih leading a recruitment and selection masterclass" loading="lazy" width="720" height="960" />
          </div>
          <div className="about-badge">
            <LogoMark size={30} />
            <span>
              <strong>200+ projects</strong> with corporates, governments &amp; NGOs
            </span>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal as="p" className="eyebrow">The Founder</Reveal>
          <SplitWords as="h2" className="h2" text="Dr. Joumana Fakih" accent={[2]} />
          <Reveal as="p" className="lede" delay={0.1}>
            A management expert who studied Business and Leadership at Harvard University and Human
            Resources Management at the American University of Beirut, Dr. Joumana holds a PhD in Human
            Resources &amp; Organization Development and is an ATD Certified Master Coach.
          </Reveal>
          <Reveal as="p" className="body" delay={0.15}>
            She has trained more than 6,000 professionals worldwide and led over 200 projects with
            corporates, governments and NGOs — bringing Harvard-standard rigor and a practical,
            human approach to every room she leads.
          </Reveal>
          <Reveal as="ul" className="cred-list" delay={0.2}>
            {credentials.map((c) => (
              <li key={c}>
                <span className="cred-ic"><I.Check width={16} height={16} /></span>
                {c}
              </li>
            ))}
          </Reveal>
          <Reveal as="blockquote" className="founder-quote" delay={0.25}>
            <p>
              “As you progress, old ideas and perspectives die off. While as new powers are unleashed,
              you are initiated into higher levels of seeing the world.”
            </p>
            <cite>— Joumana Fakih, Founder &amp; CEO</cite>
          </Reveal>
        </div>
      </div>

      <div className="container beliefs">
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
          <ul className="value-chips">
            {values.map((v) => <li key={v}>{v}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Signature diploma ---------- */
export function Signature({ onEnquire }) {
  return (
    <section className="section signature" id="signature">
      <div className="container">
        <div className="section-head center">
          <Reveal as="p" className="eyebrow">Our signature program</Reveal>
          <SplitWords as="h2" className="h2" text="Strategic Business & Leadership Diploma" accent={[3, 4]} />
          <Reveal as="p" className="lede" delay={0.1}>
            An advanced program in core business, management and leadership skills — designed so that
            what you learn on Monday is implemented on the job by Tuesday. Three levels of certification.
          </Reveal>
        </div>

        <div className="tiers">
          {tiers.map((t, i) => (
            <Reveal key={t.level} delay={i * 0.1} className="tier-wrap">
              <Spotlight className={`tier tier-${t.tone}`}>
                <div className="tier-medal" aria-hidden="true">
                  <span>{t.level[0]}</span>
                </div>
                <p className="tier-award">{t.award}</p>
                <h3 className="tier-title">{t.title}</h3>
                <ul className="tier-modules">
                  {t.modules.map(([code, name, abbr]) => (
                    <li key={code}>
                      <span className="mod-code">{code}</span>
                      <span className="mod-name">
                        {name} <span className="mod-abbr">({abbr})</span>
                      </span>
                      <span className="mod-hrs">16 hrs</span>
                    </li>
                  ))}
                </ul>
                <div className="tier-foot">
                  <span>{t.modules.length * 16} training hours</span>
                  <button className="link-btn" onClick={() => onEnquire(`Strategic Business & Leadership Diploma — ${t.level}`)}>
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

/* ---------- AI-PMP feature ---------- */
export function AiPmp() {
  return (
    <section className="aipmp" id="ai-pmp">
      <DotGrid />
      <div className="aipmp-glow" aria-hidden="true" />
      <div className="container aipmp-grid">
        <div>
          <Reveal as="p" className="eyebrow eyebrow-light">
            <span className="live-dot" /> Now enrolling
          </Reveal>
          <SplitWords as="h2" className="h2 h2-light" text="AI-PMP: project leadership for the age of AI" accent={[0]} />
          <Reveal as="p" className="lede lede-light" delay={0.1}>
            Our new flagship program brings together world-class project management practice and the
            AI tools reshaping how projects are planned, delivered and reported — taught by Dr. Joumana Fakih.
          </Reveal>
          <Reveal as="ul" className="aipmp-points" delay={0.15}>
            <li><I.Check width={18} height={18} /> Built on globally recognized project-management standards</li>
            <li><I.Check width={18} height={18} /> Practical AI for planning, scheduling, risk and reporting</li>
            <li><I.Check width={18} height={18} /> Designed for managers, engineers and project leaders</li>
          </Reveal>
          <Reveal className="aipmp-actions" delay={0.2}>
            <a href={contact.aiPmpUrl} className="btn btn-gold">
              Register now <I.Arrow />
            </a>
            <a href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent('Hello, I would like more information about the AI-PMP program.')}`} className="btn btn-outline-light" target="_blank" rel="noopener">
              <I.WhatsApp /> Ask a question
            </a>
          </Reveal>
        </div>
        <Reveal className="aipmp-card-wrap" delay={0.15}>
          <div className="aipmp-card">
            <div className="aipmp-card-inner">
              <div className="aipmp-card-top">
                <LogoMark size={44} light />
                <span className="aipmp-tag">Certificate program</span>
              </div>
              <p className="aipmp-big">
                AI<span>×</span>PMP
              </p>
              <dl className="aipmp-meta">
                <div><dt>Instructor</dt><dd>Dr. Joumana Fakih</dd></div>
                <div><dt>Language</dt><dd>Arabic &amp; English</dd></div>
                <div><dt>Format</dt><dd>Live, interactive</dd></div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Programs ---------- */
export function Programs({ onOpenCourse }) {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return tracks;
    return tracks
      .map((t) => ({ ...t, items: t.items.filter((x) => x.toLowerCase().includes(s) || t.name.toLowerCase().includes(s)) }))
      .filter((t) => t.items.length);
  }, [q]);

  return (
    <section className="section programs" id="programs">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">Programs</Reveal>
          <SplitWords as="h2" className="h2" text="Programs that move organizations forward" accent={[4]} />
          <Reveal as="p" className="lede" delay={0.1}>
            Internationally accredited certificates and diplomas, delivered in Arabic and English — in the
            classroom, live online, or on-site for your team.
          </Reveal>
        </div>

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
                <li key={d}>
                  <LogoMark size={18} frame={false} /> {d} <span className="muted">Diploma</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="catalog-col catalog-tracks" delay={0.1}>
            <div className="tracks-head">
              <h3 className="h3">Certification tracks <span className="muted">· {tracks.reduce((n, t) => n + t.items.length, 0)} courses</span></h3>
              <label className="search">
                <I.Search width={18} height={18} />
                <input
                  type="search"
                  placeholder="Search a course…"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  aria-label="Search certification courses"
                />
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
                  <ul>
                    {t.items.map((x) => <li key={x}>{x}</li>)}
                  </ul>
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

/* ---------- Course sheet (modal / bottom sheet) ---------- */
export function CourseSheet({ course, onClose, onEnquire }) {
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
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.6 }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
          >
            <div className="sheet-handle" aria-hidden="true" />
            <button ref={closeRef} className="icon-btn sheet-close" onClick={onClose} aria-label="Close">
              <I.Close />
            </button>
            <div className="sheet-body">
              <p className="eyebrow">{course.tag} · {course.hours} hrs · Arabic &amp; English</p>
              <h2 id="sheet-title" className="h2 sheet-title">{course.title}</h2>
              <p className="lede">{course.aim}</p>
              <div className="sheet-cols">
                <div>
                  <h3 className="h4">What you will be able to do</h3>
                  <ul className="check-list">
                    {course.outcomes.map((o) => <li key={o}><I.Check width={16} height={16} />{o}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="h4">Course content</h3>
                  <ul className="dash-list">
                    {course.content.map((o) => <li key={o}>{o}</li>)}
                  </ul>
                </div>
              </div>
              <div className="sheet-method">
                <h3 className="h4">How you learn</h3>
                <p>{course.method}</p>
              </div>
            </div>
            <div className="sheet-actions">
              <button className="btn btn-dark" onClick={() => { onEnquire(course.title); onClose(); }}>
                Enquire about this program <I.Arrow />
              </button>
              <a className="btn btn-ghost" href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hello, I'm interested in the "${course.title}" program.`)}`} target="_blank" rel="noopener">
                <I.WhatsApp /> WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Consulting services ---------- */
export function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal as="p" className="eyebrow">Consulting</Reveal>
            <SplitWords as="h2" className="h2" text="Beyond training: we build stronger organizations" accent={[5, 6]} />
          </div>
          <Reveal as="p" className="lede" delay={0.1}>
            Whether you are starting a business or scaling one — sole trader, family business, corporate,
            cooperative or public institution — our team works for one purpose: your success.
          </Reveal>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <Spotlight className="service">
                <span className="service-num">0{i + 1}</span>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-text">{s.text}</p>
                <ul className="service-points">
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Learning methods ---------- */
export function Methods() {
  return (
    <section className="section methods" id="methods">
      <div className="container">
        <div className="section-head center">
          <Reveal as="p" className="eyebrow">Learning methods</Reveal>
          <SplitWords as="h2" className="h2" text="Learning that fits how leaders work" accent={[4, 5]} />
        </div>
      </div>
      <div className="methods-scroller">
        {methods.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.06} className="method">
            <div className="method-img">
              <img src={`/media/methods/${m.img}.webp`} alt="" loading="lazy" />
            </div>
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

/* ---------- Impact gallery ---------- */
export function Impact() {
  return (
    <section className="section impact" id="impact">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal as="p" className="eyebrow">Impact</Reveal>
            <SplitWords as="h2" className="h2" text="In the room with leaders across the region" accent={[3]} />
          </div>
          <Reveal className="presence" delay={0.1}>
            <p className="presence-k">Where we work</p>
            <ul>
              {presence.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </Reveal>
        </div>
      </div>
      <div className="impact-rows">
        <Loop speed={60}>
          {gallery.map((g) => (
            <figure key={g.src} className="shot">
              <img src={`/media/gallery/${g.src}.webp`} alt={g.place} loading="lazy" />
              <figcaption>{g.place}</figcaption>
            </figure>
          ))}
        </Loop>
        <Loop speed={55} reverse>
          {gallery2.map((g) => (
            <figure key={g.src} className="shot shot-tall">
              <img src={`/media/gallery/${g.src}.webp`} alt={g.place} loading="lazy" />
              <figcaption>{g.place}</figcaption>
            </figure>
          ))}
        </Loop>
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
        <div className="section-head split">
          <div>
            <Reveal as="p" className="eyebrow">Watch &amp; learn</Reveal>
            <SplitWords as="h2" className="h2" text="Leadership insights from Dr. Joumana" accent={[3, 4]} />
          </div>
          <Reveal className="reels-follow" delay={0.1}>
            <p className="lede">Short, practical lessons on leadership, management and career growth — every week on Instagram.</p>
            <a href={contact.instagramFounder} target="_blank" rel="noopener" className="btn btn-ghost">
              <I.Instagram /> @dr.joumanafakih
            </a>
          </Reveal>
        </div>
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
    <section className="section testimonials" id="testimonials" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="container testi-inner">
        <Reveal as="p" className="eyebrow center">What leaders say</Reveal>
        <div className="testi-stage" aria-live="polite">
          <span className="testi-mark" aria-hidden="true">“</span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              className="testi"
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </figcaption>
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

/* ---------- Membership ---------- */
export function Membership() {
  return (
    <section className="section membership" id="membership">
      <div className="container">
        <Reveal className="member-card">
          <div className="member-copy">
            <p className="eyebrow">International Professional Membership</p>
            <h2 className="h2">Join a global community of professionals from 50+ countries</h2>
            <p className="body">
              Our consultants, trainers and members are talent-development managers, instructional designers,
              performance consultants, coaches and leaders — working in organizations of every size and sector.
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
