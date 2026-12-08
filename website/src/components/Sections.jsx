import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Reveal, SplitWords, CountUp, Spotlight, Loop } from '../effects/primitives.jsx';
import DotGrid from '../effects/DotGrid.jsx';
import { LogoMark } from './Logo.jsx';
import Lightbox from './Lightbox.jsx';
import * as I from './Icons.jsx';
import {
  ui, stats, founderHighlights, credentials, values, tiers, courses, diplomas, tracks, services, methods,
  testimonials, aiTestimonials, gallery, gallery2, events, reels, reelPlaceholders, presence, contact,
  aiPmp, aiSales, showAiSales, caseStudies, clientLogos, clientGroups, processSteps, teaserItems, servicePaths, approach,
  trainingFormats, certInfo, featuredCases, photos, photoCaptions, isAr, L, waLink } from '../data.js';

export const enquire = (what) => {
  window.location.href = L(`/contact/?interest=${encodeURIComponent(what)}#form`);
};
const wa = (topic) => waLink(topic);

// Section heading. `t` is [title, accentIndexes] from ui.
function Head({ eyebrow, t, lede, center, split, light, children }) {
  return (
    <div className={`section-head ${center ? 'center' : ''} ${split ? 'split' : ''}`}>
      <div>
        <Reveal as="p" className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</Reveal>
        <SplitWords as="h2" className={`h2 ${light ? 'h2-light' : ''}`} text={t[0]} accent={t[1]} />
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
      {children} <I.Arrow className="flip" width={18} height={18} />
    </a>
  );
}

/* ---------- Stats ---------- */
export function Stats() {
  return (
    <section className="stats" aria-label={ui.statsLabel}>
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
  const f = ui.founder;
  return (
    <section className="section about" id="founder">
      <div className="container about-grid">
        <Reveal className="about-media">
          <div className="about-photo">
            <img src="/media/people/joumana-executive.webp" alt={f.photoAlt} loading="lazy" width="640" height="877" />
          </div>
          <div className="about-photo-2">
            <img src="/media/people/joumana-speaking.webp" alt={f.speakingAlt} loading="lazy" width="638" height="739" />
          </div>
          <div className="about-badge">
            <LogoMark size={30} />
            <span><strong><bdi>{f.badgeK}</bdi></strong> {f.badgeV}</span>
          </div>
        </Reveal>

        <div className="about-copy">
          <Reveal as="p" className="eyebrow">{f.eyebrow}</Reveal>
          <SplitWords as="h2" className="h2" text={f.title[0]} accent={f.title[1]} />
          <Reveal as="p" className="lede" delay={0.1}>{full ? f.lede : f.short}</Reveal>
          {full && <Reveal as="p" className="body" delay={0.15}>{f.full}</Reveal>}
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
              <p>{f.quote}</p>
              <cite>{f.cite}</cite>
            </Reveal>
          ) : (
            <>
              <Reveal className="founder-ggg" delay={0.25}>
                <LogoMark size={26} />
                <p><strong>{f.gggK}</strong> {f.gggText}</p>
              </Reveal>
              <Reveal className="more-links" delay={0.3}>
                <MoreLink href={L('/about/#founder')}>{f.more}</MoreLink>
                <MoreLink href={L('/about/#who')}>{f.discover}</MoreLink>
              </Reveal>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <section className="highlights" aria-label={ui.highlightsLabel}>
      <div className="container highlights-grid">
        {founderHighlights.map((h, i) => (
          <Reveal key={h.k} className="highlight" delay={i * 0.08}>
            <p className="highlight-k gold-text"><bdi>{h.k}</bdi></p>
            <p className="highlight-v">{h.v}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Beliefs() {
  const b = ui.beliefs;
  return (
    <section className="section beliefs-section">
      <div className="container">
        <Head eyebrow={b.eyebrow} t={b.title} center />
        <div className="beliefs">
          <Reveal className="belief">
            <p className="belief-k">{b.vision}</p>
            <p className="belief-v">{b.visionText}</p>
          </Reveal>
          <Reveal className="belief" delay={0.08}>
            <p className="belief-k">{b.mission}</p>
            <p className="belief-v">{b.missionText}</p>
          </Reveal>
          <Reveal className="belief belief-values" delay={0.16}>
            <p className="belief-k">{b.values}</p>
            <ul className="value-chips">{values.map((v) => <li key={v}>{v}</li>)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- AI programs (dark) ---------- */
export function AiPrograms({ detailed = false }) {
  const a = ui.ai;
  return (
    <section className="aipmp" id="ai">
      <DotGrid />
      <div className="aipmp-glow" aria-hidden="true" />
      <div className="container">
        <Head light eyebrow={<><span className="live-dot" /> {a.eyebrow}</>} t={a.title} lede={a.lede} />
        <div className="ai-cards">
          <Reveal className="ai-card-wrap">
            <div className="aipmp-card">
              <div className="aipmp-card-inner">
                <div className="aipmp-card-top">
                  <span className="aipmp-tag">{a.pmpTag}</span>
                  <span className="ai-price"><bdi>{aiPmp.price}</bdi></span>
                </div>
                <p className="ai-short gold-text" dir="ltr">{aiPmp.short}</p>
                <h3 className="ai-title">{aiPmp.title}</h3>
                <p className="ai-lede">{aiPmp.lede}</p>
                <dl className="ai-facts">
                  {aiPmp.facts.map(([k, v]) => <div key={v}><dt><bdi>{k}</bdi></dt><dd>{v}</dd></div>)}
                </dl>
                <div className="ai-actions">
                  <a href={contact.aiPmpUrl} className="btn btn-gold">{a.start} <I.Arrow className="flip" /></a>
                  <a href={wa(a.waPmp)} className="btn btn-outline-light" target="_blank" rel="noopener"><I.WhatsApp /> {a.ask}</a>
                </div>
              </div>
            </div>
          </Reveal>
          {!showAiSales && (
            <Reveal className="ai-card-wrap" delay={0.1}>
              <figure className="ai-cert">
                <img src="/media/gallery/certificate-ai-pmp.webp" alt={a.certAlt} loading="lazy" width="1400" height="1049" />
                <figcaption><strong>{a.certTitle}</strong>{a.certText}</figcaption>
              </figure>
            </Reveal>
          )}
          {showAiSales && <Reveal className="ai-card-wrap" delay={0.1}>
            <div className="aipmp-card is-quiet">
              <div className="aipmp-card-inner">
                <div className="aipmp-card-top">
                  <span className="aipmp-tag">{a.salesTag}</span>
                </div>
                <p className="ai-short gold-text">{aiSales.short}</p>
                <h3 className="ai-title">{aiSales.title}</h3>
                <p className="ai-lede">{aiSales.lede}</p>
                <dl className="ai-facts">
                  {aiSales.facts.map(([k, v]) => <div key={v}><dt><bdi>{k}</bdi></dt><dd>{v}</dd></div>)}
                </dl>
                <div className="ai-actions">
                  <a href={`${contact.aiSalesUrl}#register`} className="btn btn-gold">{a.joinNext} <I.Arrow className="flip" /></a>
                  <a href={contact.aiSalesUrl} className="btn btn-outline-light">{a.details}</a>
                </div>
              </div>
            </div>
          </Reveal>}
        </div>

        {detailed && (
          <div className="ai-detail">
            <Reveal className="ai-detail-col">
              <h3 className="h3 h3-light">{a.pmpGet}</h3>
              <ul className="aipmp-points">
                {aiPmp.includes.map((x) => <li key={x}><I.Check width={18} height={18} /> {x}</li>)}
              </ul>
            </Reveal>
            <Reveal className="ai-detail-col" delay={0.1}>
              <h3 className="h3 h3-light">{a.audience}</h3>
              <ul className="ai-audience">
                {aiPmp.audience.map((x) => <li key={x}>{x}</li>)}
              </ul>
              {showAiSales && (
                <>
                  <h3 className="h3 h3-light ai-sub">{a.salesLearn}</h3>
                  <ul className="aipmp-points">
                    {aiSales.learn.map((x) => <li key={x}><I.Check width={18} height={18} /> {x}</li>)}
                  </ul>
                </>
              )}
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- Programs teaser (home) ---------- */
export function ProgramsTeaser() {
  const t = ui.teaser;
  return (
    <section className="section teaser">
      <div className="container">
        <Head eyebrow={t.eyebrow} t={t.title} lede={t.lede} split>
          <MoreLink href={L('/training/')}>{t.all}</MoreLink>
        </Head>
        <div className="teaser-grid">
          {teaserItems.map((x, i) => (
            <Reveal key={x.href} delay={i * 0.08}>
              <a href={x.href} className="teaser-card">
                <div className="teaser-img"><img src={x.img} alt="" loading="lazy" /></div>
                <div className="teaser-body">
                  <span className="course-tag">{x.k}</span>
                  <h3 className="course-title">{x.t}</h3>
                  <p className="course-sum">{x.d}</p>
                  <span className="course-more">{ui.explore} <I.Arrow className="flip" width={16} height={16} /></span>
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
  const s = ui.signature;
  return (
    <section className="section signature" id="signature">
      <div className="container">
        <Head center eyebrow={s.eyebrow} t={s.title} lede={s.lede} />
        <div className="tiers">
          {tiers.map((t, i) => (
            <Reveal key={t.tone} delay={i * 0.1} className="tier-wrap">
              <Spotlight className={`tier tier-${t.tone}`}>
                <div className="tier-medal" aria-hidden="true"><span>{['B', 'S', 'G'][i]}</span></div>
                <p className="tier-award">{t.award}</p>
                <h3 className="tier-title">{t.title}</h3>
                <ul className="tier-modules">
                  {t.modules.map(([code, name, abbr]) => (
                    <li key={code}>
                      <span className="mod-code" dir="ltr">{code}</span>
                      <span className="mod-name">{name} <span className="mod-abbr">(<bdi>{abbr}</bdi>)</span></span>
                      <span className="mod-hrs">16 {s.hrs}</span>
                    </li>
                  ))}
                </ul>
                <div className="tier-foot">
                  <span>{t.modules.length * 16} {s.trainingHours}</span>
                  <button className="link-btn" onClick={() => enquire(`${s.enquirePrefix}${t.level}`)}>
                    {ui.enquire} <I.Arrow className="flip" width={16} height={16} />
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
  const c = ui.catalog;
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
        <Head eyebrow={c.eyebrow} t={c.title} lede={c.lede} />
        <div className="course-grid">
          {courses.map((x, i) => (
            <Reveal key={x.id} delay={(i % 4) * 0.06}>
              <Spotlight as="button" className="course-card" onClick={() => onOpenCourse(x)} aria-haspopup="dialog">
                <span className="course-tag">{x.tag}</span>
                <h3 className="course-title">{x.title}</h3>
                <p className="course-sum">{x.summary}</p>
                <span className="course-foot">
                  <span>{x.hours} {c.hrsCert}</span>
                  <span className="course-more">{c.view} <I.Arrow className="flip" width={16} height={16} /></span>
                </span>
              </Spotlight>
            </Reveal>
          ))}
        </div>

        <div className="catalog">
          <Reveal className="catalog-col">
            <h3 className="h3">{c.diplomas}</h3>
            <ul className="diploma-list">
              {diplomas.map((d) => (
                <li key={d}><LogoMark size={18} frame={false} /> {d} <span className="muted">{c.diploma}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="catalog-col catalog-tracks" delay={0.1}>
            <div className="tracks-head">
              <h3 className="h3">{c.tracks} <span className="muted">· {total} {c.courses}</span></h3>
              <label className="search">
                <I.Search width={18} height={18} />
                <input type="search" placeholder={c.search} value={q} onChange={(e) => setQ(e.target.value)} aria-label={c.searchLabel} />
              </label>
            </div>
            <div className="tracks">
              {filtered.map((t) => (
                <details key={t.code} className="track" open={!!q.trim()}>
                  <summary>
                    <span className="track-code" dir="ltr">{t.code}</span>
                    <span className="track-name">{t.name}</span>
                    <span className="track-count">{t.items.length}</span>
                    <I.Plus className="track-ic" width={18} height={18} />
                  </summary>
                  <ul>{t.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </details>
              ))}
              {!filtered.length && <p className="muted">{c.none}</p>}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Course sheet ---------- */
export function CourseSheet({ course, onClose }) {
  const s = ui.sheet;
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
            <button ref={closeRef} className="icon-btn sheet-close" onClick={onClose} aria-label={ui.close}><I.Close /></button>
            <div className="sheet-body">
              <p className="eyebrow">{course.tag} · {course.hours} {s.meta}</p>
              <h2 id="sheet-title" className="h2 sheet-title">{course.title}</h2>
              <p className="lede">{course.aim}</p>
              <div className="sheet-cols">
                <div>
                  <h3 className="h4">{s.outcomes}</h3>
                  <ul className="check-list">{course.outcomes.map((o) => <li key={o}><I.Check width={16} height={16} />{o}</li>)}</ul>
                </div>
                <div>
                  <h3 className="h4">{s.content}</h3>
                  <ul className="dash-list">{course.content.map((o) => <li key={o}>{o}</li>)}</ul>
                </div>
              </div>
              <div className="sheet-method">
                <h3 className="h4">{s.method}</h3>
                <p>{course.method}</p>
              </div>
            </div>
            <div className="sheet-actions">
              <button className="btn btn-dark" onClick={() => enquire(course.title)}>{s.enquire} <I.Arrow className="flip" /></button>
              <a className="btn btn-ghost" href={wa(`${s.wa} ${course.title}`)} target="_blank" rel="noopener"><I.WhatsApp /> {ui.whatsapp}</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Consulting ---------- */
export function Services({ items = services, head = ui.services, id = 'services', className = '' }) {
  const s = head;
  return (
    <section className={`section services ${className}`} id={id}>
      <div className="container">
        <Head eyebrow={s.eyebrow} t={s.title} lede={s.lede} split />
        <div className="services-grid">
          {items.map((x, i) => (
            <Reveal key={x.title} delay={i * 0.08}>
              <Spotlight className="service">
                <span className="service-num">0{i + 1}</span>
                <h3 className="service-title">{x.title}</h3>
                <p className="service-text">{x.text}</p>
                <ul className="service-points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                {x.href && <a className="service-link" href={L(x.href)}>{x.link} <I.Arrow className="flip" width={16} height={16} /></a>}
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process({ steps = processSteps, head = ui.process, id = 'process', className = '' }) {
  return (
    <section className={`section process ${className}`} id={id}>
      <div className="container">
        <Head center eyebrow={head.eyebrow} t={head.title} lede={head.lede} />
        <ol className={`steps steps-${steps.length}`}>
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} className="step" delay={i * 0.08}>
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </ol>
        {head.note && <Reveal as="p" className="steps-note">{head.note}</Reveal>}
      </div>
    </section>
  );
}

/* ---------- Home: the three service paths ---------- */
export function ServicePaths() {
  const t = ui.paths;
  return (
    <section className="section teaser paths" id="services">
      <div className="container">
        <Head eyebrow={t.eyebrow} t={t.title} lede={t.lede} />
        <div className="teaser-grid">
          {servicePaths.map((x, i) => (
            <Reveal key={x.id} delay={i * 0.08}>
              <a href={x.href} className={`teaser-card ${x.featured ? 'is-featured' : ''}`}>
                <div className="teaser-img"><img src={x.img} alt="" loading="lazy" style={x.pos ? { objectPosition: x.pos } : undefined} /></div>
                <div className="teaser-body">
                  <span className="service-num">0{i + 1}</span>
                  <h3 className="course-title">{x.t}</h3>
                  <p className="course-sum">{x.d}</p>
                  <span className="course-more">{x.link} <I.Arrow className="flip" width={16} height={16} /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About: who we are ---------- */
export function WhoWeAre() {
  const a = ui.about;
  return (
    <section className="section who" id="who">
      <div className="container who-grid">
        <div>
          <Reveal as="p" className="eyebrow">{a.whoEyebrow}</Reveal>
          <SplitWords as="h2" className="h2" text={a.whoTitle[0]} accent={a.whoTitle[1]} />
        </div>
        <Reveal delay={0.1}>
          <p className="lede">{a.who}</p>
          <ul className="who-links">
            {servicePaths.map((x) => (
              <li key={x.id}><a href={x.href}>{x.t} <I.Arrow className="flip" width={16} height={16} /></a></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export const Approach = () => (
  <Process steps={approach} head={{ eyebrow: ui.about.approachEyebrow, title: ui.about.approachTitle }} id="approach" />
);

export const TrainingFormats = () => (
  <Services items={trainingFormats} head={ui.formats} id="formats" className="formats" />
);

export const CertInfo = () => (
  <Process steps={certInfo} head={ui.cert} id="certification" className="cert-info" />
);

export function Methods() {
  return (
    <section className="section methods" id="methods">
      <div className="container">
        <Head center eyebrow={ui.methods.eyebrow} t={ui.methods.title} />
      </div>
      <div className="methods-scroller">
        {methods.map((m, i) => (
          <Reveal key={m.img} delay={i * 0.06} className="method">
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
const photo = (g) => ({ src: `/media/${g.dir}/${g.src}.webp`, alt: g.place, caption: g.place });
const newPhotos = photos.map((p) => ({ src: p.src, dir: 'photos', place: photoCaptions[p.k] }));

export function ImpactStrip() {
  const row = newPhotos.slice(0, 12);
  const items = row.map(photo);
  const [open, setOpen] = useState(null);
  return (
    <section className="section impact impact-strip">
      <div className="container">
        <Head eyebrow={ui.impact.eyebrow} t={ui.impact.title} split>
          <MoreLink href={L('/impact/')}>{ui.impact.more}</MoreLink>
        </Head>
      </div>
      <Loop speed={60}>
        {row.map((g, i) => (
          <button key={g.dir + g.src} type="button" className="shot shot-btn" onClick={() => setOpen(i)} aria-label={`${ui.openPhoto} ${g.place}`}>
            <img src={`/media/${g.dir}/${g.src}.webp`} alt="" loading="lazy" draggable="false" />
            <span className="shot-cap">{g.place}</span>
            <span className="shot-zoom" aria-hidden="true"><I.Plus width={18} height={18} /></span>
          </button>
        ))}
      </Loop>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}

export function Gallery() {
  const all = [
    ...newPhotos,
    ...gallery.map((e) => ({ ...e, dir: 'gallery' })),
    ...gallery2.map((e) => ({ ...e, dir: 'gallery' })),
  ].slice(0, 36);
  const items = all.map((g) => ({ ...photo(g), layoutId: `photo-${g.dir}-${g.src}` }));
  const [open, setOpen] = useState(null);
  return (
    <section className="section gallery-section" id="training-portfolio">
      <div className="container">
        <Head eyebrow={ui.gallery.eyebrow} t={ui.gallery.title} split>
          <div className="presence">
            <p className="presence-k">{ui.gallery.where}</p>
            <ul>{presence.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </Head>
        <div className="masonry">
          {all.map((g, i) => (
            <Reveal key={g.dir + g.src} className="masonry-item" delay={(i % 3) * 0.05}>
              <button type="button" className="shot shot-free shot-btn" onClick={() => setOpen(i)} aria-label={`${ui.openPhoto} ${g.place}`}>
                <motion.img
                  layoutId={items[i].layoutId}
                  src={items[i].src}
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
                <span className="shot-cap">{g.place}</span>
                <span className="shot-zoom" aria-hidden="true"><I.Plus width={18} height={18} /></span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}

export function ClientsWall() {
  const k = ui.clients;
  const [tab, setTab] = useState('all');
  const [open, setOpen] = useState(false);
  const tabs = [{ id: 'all', ids: clientLogos }, ...clientGroups];
  const list = tabs.find((t) => t.id === tab).ids;
  return (
    <section className="section clients" id="beneficiaries">
      <div className="container">
        <Head center eyebrow={k.eyebrow} t={k.title} lede={k.lede} />
        <Reveal className="cl-tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id}
              className={`cl-tab ${tab === t.id ? 'is-on' : ''}`} onClick={() => { setTab(t.id); setOpen(false); }}>
              {t.id === 'all' ? k.all : k.groups[t.id]} <span className="cl-n">{t.ids.length}</span>
            </button>
          ))}
        </Reveal>
        <div className={`cl-wall ${open || list.length <= 12 ? 'is-open' : ''}`}>
          <div className="cl-grid" key={tab}>
            {list.map((l, i) => (
              <div key={l} className="cl-tile" style={{ '--i': Math.min(i, 24) }}>
                <img src={`/media/clients/${l}.webp`} alt="" loading="lazy" width="142" height="142" />
              </div>
            ))}
          </div>
          {list.length > 12 && (
            <button type="button" className="cl-more" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
              {open ? k.less : `${k.more} (${list.length})`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Institutional impact (case studies) ---------- */
function CaseCard({ c, k }) {
  return (
    <details className="case">
      <summary>
        <span className="case-logo" aria-hidden="true">
          {c.logo ? <img src={`/media/clients/${c.logo}.webp`} alt="" loading="lazy" width="64" height="64" /> : (
            <svg className="case-ic" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5M9 10h.01M12 10h.01M15 10h.01M9 13h.01M12 13h.01M15 13h.01" />
            </svg>
          )}
        </span>
        <span className="case-head">
          <strong className="case-name">{c.name}</strong>
          <span className="case-meta">{c.meta?.length ? c.meta.join(' · ') : '\u00a0'}</span>
          <span className="case-impact"><b>{c.ongoing ? k.expected : k.impact}:</b> {c.impact}</span>
          <span className="case-open">{k.open} <I.Plus className="track-ic" width={16} height={16} /></span>
        </span>
      </summary>
      <div className="case-body">
        {c.context && (<><h4>{k.context}</h4><p>{c.context}</p></>)}
        <h4>{k.intervention}</h4>
        <ul>{c.intervention.map((x) => <li key={x}>{x}</li>)}</ul>
        {c.transformation?.length > 0 && (<><h4>{k.transformation}</h4><ul>{c.transformation.map((x) => <li key={x}>{x}</li>)}</ul></>)}
      </div>
    </details>
  );
}

export function CaseStudies({ featured = false }) {
  const k = ui.cases;
  if (featured) {
    const list = featuredCases.map((id) => caseStudies.find((c) => c.id === id)).filter(Boolean);
    return (
      <section className="section cases cases-featured" id="stories">
        <div className="container">
          <Head eyebrow={k.eyebrow} t={k.featuredTitle} lede={k.featuredLede} split>
            <MoreLink href={L('/impact/')}>{k.more}</MoreLink>
          </Head>
          <div className="case-grid case-grid-3">
            {list.map((c, i) => <Reveal key={c.id} delay={i * 0.06}><CaseCard c={c} k={k} /></Reveal>)}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="section cases" id="cases">
      <div className="container">
        <Head eyebrow={k.eyebrow} t={k.title} lede={k.lede} />
        {['public', 'company'].map((g) => (
          <div key={g} className="case-group">
            <Reveal as="h3" className="case-group-k">{k[g]}</Reveal>
            <div className="case-grid">
              {caseStudies.filter((c) => c.group === g).map((c, i) => (
                <Reveal key={c.id} delay={(i % 2) * 0.05}><CaseCard c={c} k={k} /></Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
export function Testimonials() {
  const L = ui.testimonials;
  const [[i, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = (step) => setState(([x]) => [(x + step + n) % n, step]);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), 7000);
    return () => clearTimeout(t);
  }, [i, paused, n]);
  const t = testimonials[i];
  const rtl = isAr ? -1 : 1;
  const onDragEnd = (_, info) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -60) go(rtl);
    else if (swipe > 60) go(-rtl);
  };
  return (
    <section className="section testimonials" onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="container testi-inner">
        <Reveal as="p" className="eyebrow center">{L.eyebrow}</Reveal>
        <div className="testi-stage" aria-live="polite">
          <span className="testi-mark" aria-hidden="true">“</span>
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.figure
              key={i}
              className="testi"
              custom={dir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.55}
              onDragStart={() => setPaused(true)}
              onDragEnd={(e, info) => { setPaused(false); onDragEnd(e, info); }}
              variants={{
                enter: (d) => ({ opacity: 0, x: d * rtl * 70, filter: 'blur(6px)' }),
                center: { opacity: 1, x: 0, filter: 'blur(0px)' },
                exit: (d) => ({ opacity: 0, x: d * rtl * -70, filter: 'blur(6px)' }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote>{t.quote}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="testi-nav">
          <button className="icon-btn" onClick={() => go(-1)} aria-label={L.prev}><I.Left className="flip" /></button>
          <div className="testi-dots">
            {testimonials.map((x, k) => (
              <button key={x.name} className={k === i ? 'is-on' : ''} onClick={() => setState([k, k > i ? 1 : -1])} aria-label={`${L.from} ${x.name}`} />
            ))}
          </div>
          <button className="icon-btn" onClick={() => go(1)} aria-label={L.next}><I.Right className="flip" /></button>
        </div>
      </div>
    </section>
  );
}

export function Voices() {
  return (
    <section className="section voices" id="stories">
      <div className="container">
        <Head eyebrow={ui.voices.eyebrow} t={ui.voices.title} />
        <div className="voices-grid">
          {aiTestimonials.map((t, i) => (
            <Reveal key={t.photo} delay={i * 0.06}>
              <Spotlight as="figure" className="voice">
                <span className="stars" role="img" aria-label={ui.voices.stars}>
                  {[0, 1, 2, 3, 4].map((k) => (
                    <svg key={k} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3L12 17.1l-5.6 3 1.1-6.3L2.9 9.4l6.3-.9L12 2.8Z" />
                    </svg>
                  ))}
                </span>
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
// A hosted reel: shows its cover and plays (with sound) only when tapped. Starting one
// pauses any other reel that is playing; a reel also pauses when scrolled out of view.
let playingReel = null;
function ReelVideo({ r }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (v.paused) {
      if (playingReel && playingReel !== v) playingReel.pause();
      playingReel = v;
      v.muted = false;
      v.play().catch(() => {});
    } else v.pause();
  };
  return (
    <div className={`reel reel-video ${playing ? 'is-playing' : ''}`}>
      <video ref={ref} src={`/media/reels/${r.video}`} poster={r.poster ? `/media/reels/${r.poster}` : undefined} playsInline preload="none"
        onClick={toggle} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
      <div className="reel-cap">
        <button type="button" className="reel-play" onClick={toggle} aria-label={`${ui.reels.play} ${r.title}`}><I.Play width={18} height={18} /></button>
        <span>{r.title}</span>
      </div>
    </div>
  );
}

// An Instagram reel: shows the cover first, and loads Instagram's player inside the card on tap.
function ReelInstagram({ r }) {
  const [on, setOn] = useState(false);
  const id = (r.instagram.match(/\/(?:reel|p)\/([A-Za-z0-9_-]+)/) || [])[1];
  if (on && id) {
    return (
      <div className="reel reel-ig">
        <iframe src={`https://www.instagram.com/reel/${id}/embed/`} title={r.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        <a className="reel-ig-open" href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noopener"><I.Instagram width={14} height={14} /> {ui.reels.open}</a>
      </div>
    );
  }
  return (
    <button type="button" className="reel reel-link" onClick={() => setOn(true)} aria-label={r.title}>
      <img src={`/media/${r.poster}.webp`} alt="" loading="lazy" />
      <span className="reel-play"><I.Play width={22} height={22} /></span>
      <span className="reel-cap">{r.title}</span>
    </button>
  );
}

export function Reels() {
  const R = ui.reels;
  const has = reels.length > 0;
  return (
    <section className="section reels" id="watch">
      <div className="container">
        <Head eyebrow={R.eyebrow} t={R.title} lede={R.lede} split>
          <a href={contact.instagramFounder} target="_blank" rel="noopener" className="btn btn-ghost"><I.Instagram /> <bdi>@dr.joumanafakih</bdi></a>
        </Head>
      </div>
      <div className="reels-row">
        {has
          ? reels.map((r) => (
              <div key={r.video || r.instagram} className="reel-wrap">
                {r.instagram ? <ReelInstagram r={r} /> : <ReelVideo r={r} />}
              </div>
            ))
          : reelPlaceholders.map((r) => (
              <div key={r.poster} className="reel-wrap">
                <a className="reel reel-link" href={contact.instagramFounder} target="_blank" rel="noopener">
                  <img src={`/media/${r.poster}.webp`} alt="" loading="lazy" />
                  <span className="reel-play"><I.Play width={22} height={22} /></span>
                  <span className="reel-cap">{r.title}<small>{R.more}</small></span>
                </a>
              </div>
            ))}
      </div>
    </section>
  );
}

/* ---------- Membership ---------- */
export function Membership() {
  const m = ui.membership;
  return (
    <section className="section membership">
      <div className="container">
        <Reveal className="member-card">
          <div className="member-copy">
            <p className="eyebrow">{m.eyebrow}</p>
            <h2 className="h2">{m.title}</h2>
            <p className="body">{m.text}</p>
          </div>
          <ul className="member-perks">
            {m.perks.map((p) => <li key={p}><I.Check width={18} height={18} /> {p}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Closing CTA ---------- */
export function CtaBand({ title = ui.cta.title, text = ui.cta.text, btn = ui.bookConsult, href = '/contact/' }) {
  return (
    <section className="cta-band">
      <div className="container">
        <Reveal className="cta-card">
          <div>
            <h2 className="h2">{title}</h2>
            <p className="lede">{text}</p>
          </div>
          <div className="cta-actions">
            <a href={L(href)} className="btn btn-dark">{btn} <I.Arrow className="flip" /></a>
            <a href={waLink()} className="btn btn-ghost" target="_blank" rel="noopener"><I.WhatsApp /> {ui.whatsapp}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
