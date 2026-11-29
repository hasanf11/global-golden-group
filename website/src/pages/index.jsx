import { useCallback, useState } from 'react';
import Hero from '../components/Hero.jsx';
import PageHero from '../components/PageHero.jsx';
import {
  Stats, Founder, Highlights, Beliefs, AiPrograms, ProgramsTeaser, Signature, Programs, CourseSheet,
  Services, Process, Methods, ImpactStrip, Gallery, ClientsWall, Testimonials, Voices, Reels,
  Membership, CtaBand, CaseStudies,
} from '../components/Sections.jsx';
import { Contact } from '../components/Contact.jsx';
import ProgramLanding from '../components/ProgramLanding.jsx';
import Coaching from '../components/Coaching.jsx';
import { ui, landings } from '../data.js';

const H = ui.pageHeroes;
const hero = (k) => ({ crumb: H[k].crumb, eyebrow: H[k].eyebrow, title: H[k].title[0], accent: H[k].title[1], lede: H[k].lede });

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Founder />
      <AiPrograms />
      <ProgramsTeaser />
      <ImpactStrip />
      <Testimonials />
      <CtaBand />
    </>
  );
}

function About() {
  return (
    <>
      <PageHero {...hero('about')} />
      <Highlights />
      <Founder full />
      <Stats />
      <Beliefs />
      <Membership />
      <CtaBand />
    </>
  );
}

function ProgramsPage() {
  const [course, setCourse] = useState(null);
  const close = useCallback(() => setCourse(null), []);
  return (
    <>
      <PageHero {...hero('programs')}>
        <div className="jump">
          {H.programs.jump.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div>
      </PageHero>
      <AiPrograms detailed />
      <Signature />
      <Programs onOpenCourse={setCourse} />
      <Methods />
      <CtaBand title={ui.cta.programsTitle} text={ui.cta.programsText} />
      <CourseSheet course={course} onClose={close} />
    </>
  );
}

function Consulting() {
  return (
    <>
      <PageHero {...hero('consulting')} image="/media/events/c12.webp" imageAlt={H.consulting.imageAlt} />
      <Services />
      <Process />
      <Testimonials />
      <CtaBand title={ui.cta.consultingTitle} />
    </>
  );
}

function Impact() {
  return (
    <>
      <PageHero {...hero('impact')} />
      <Stats />
      <Gallery />
      <CaseStudies />
      <Voices />
      <Testimonials />
      <ClientsWall />
      <Reels />
      <CtaBand />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero {...hero('contact')} />
      <Contact />
    </>
  );
}

const AiPmpPage = () => <ProgramLanding p={landings.aiPmp} />;
const AiSalesPage = () => <ProgramLanding p={landings.aiSales} />;

function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound-inner">
        <p className="notfound-code gold-text">404</p>
        <h1 className="h2">Page not found <span className="nf-ar" lang="ar" dir="rtl">· الصفحة غير موجودة</span></h1>
        <p className="lede">The page you’re looking for has moved or no longer exists.</p>
        <div className="ai-actions nf-actions">
          <a className="btn btn-dark" href="/">Home</a>
          <a className="btn btn-ghost" href="/programs/">Programs</a>
          <a className="btn btn-ghost" href="/ar/" lang="ar">الصفحة الرئيسية</a>
        </div>
      </div>
    </section>
  );
}

export const PAGES = {
  home: Home, about: About, programs: ProgramsPage, consulting: Consulting, impact: Impact, contact: ContactPage,
  'ai-pmp': AiPmpPage, 'ai-sales': AiSalesPage, coaching: Coaching, notfound: NotFound,
};
