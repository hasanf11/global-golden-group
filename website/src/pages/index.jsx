import { useCallback, useState } from 'react';
import Hero from '../components/Hero.jsx';
import ScrollStory from '../components/ScrollStory.jsx';
import PageHero from '../components/PageHero.jsx';
import {
  Stats, Founder, Highlights, AiPrograms, Signature, Programs, CourseSheet, Services, Process, Gallery,
  ClientsWall, Testimonials, Voices, Reels, ProgramsTeaser, ImpactStrip, CtaBand, CaseStudies, ServicePaths, WhoWeAre, Approach, TrainingFormats, CertInfo,
} from '../components/Sections.jsx';
import { Contact } from '../components/Contact.jsx';
import ProgramLanding from '../components/ProgramLanding.jsx';
import Coaching from '../components/Coaching.jsx';
import { ui, landings, L } from '../data.js';

const H = ui.pageHeroes;
const hero = (k) => ({ crumb: H[k].crumb, eyebrow: H[k].eyebrow, title: H[k].title[0], accent: H[k].title[1], lede: H[k].lede });
const Jump = ({ k }) => (
  <div className="jump">
    {H[k].jump.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
  </div>
);

// Home: short, per the brief. The coaching session with Dr. Joumana is the hero's main action.
function Home() {
  return (
    <>
      <ScrollStory />
      <Hero />
      <ServicePaths />
      <Stats />
      <Founder />
      <WhoWeAre home />
      <ProgramsTeaser />
      <ImpactStrip />
      <Reels />
      <CaseStudies featured />
      <CtaBand />
    </>
  );
}

function About() {
  return (
    <>
      <PageHero {...hero('about')}><Jump k="about" /></PageHero>
      <WhoWeAre />
      <Founder full />
      <Highlights />
      <Approach />
      <CtaBand />
    </>
  );
}

function CompanyDevelopment() {
  return (
    <>
      <PageHero {...hero('company-development')} image="/media/events/c12.webp" imageAlt={H['company-development'].imageAlt}>
        <a className="btn btn-dark" href={L('/contact/?service=company#form')}>{H['company-development'].cta}</a>
      </PageHero>
      <Services />
      <Process />
      <CaseStudies />
      <CtaBand title={ui.cta.consultingTitle} text={ui.cta.consultingText} btn={ui.cta.consultingBtn} href="/contact/?service=company#form" />
    </>
  );
}

function Training() {
  const [course, setCourse] = useState(null);
  const close = useCallback(() => setCourse(null), []);
  return (
    <>
      <PageHero {...hero('training')}><Jump k="training" /></PageHero>
      <TrainingFormats />
      <AiPrograms detailed />
      <Signature />
      <Programs onOpenCourse={setCourse} />
      <CertInfo />
      <CtaBand title={ui.cta.programsTitle} text={ui.cta.programsText} btn={ui.cta.programsBtn} href="/contact/?service=training&format=corporate#form" />
      <CourseSheet course={course} onClose={close} />
    </>
  );
}

function Impact() {
  return (
    <>
      <PageHero {...hero('impact')}><Jump k="impact" /></PageHero>
      <Stats />
      <CaseStudies />
      <Gallery />
      <ClientsWall />
      <Voices />
      <Testimonials />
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
          <a className="btn btn-ghost" href="/coaching/">Business Coaching</a>
          <a className="btn btn-ghost" href="/ar/" lang="ar">الصفحة الرئيسية</a>
        </div>
      </div>
    </section>
  );
}

export const PAGES = {
  home: Home, about: About, 'company-development': CompanyDevelopment, training: Training, impact: Impact, contact: ContactPage,
  'ai-pmp': AiPmpPage, 'ai-sales': AiSalesPage, coaching: Coaching, notfound: NotFound,
};
