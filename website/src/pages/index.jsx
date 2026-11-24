import { useCallback, useState } from 'react';
import Hero from '../components/Hero.jsx';
import PageHero from '../components/PageHero.jsx';
import {
  Stats, Founder, Highlights, Beliefs, AiPrograms, ProgramsTeaser, Signature, Programs, CourseSheet,
  Services, Process, Methods, ImpactStrip, Gallery, ClientsWall, Testimonials, Voices, Reels,
  Membership, CtaBand,
} from '../components/Sections.jsx';
import { Contact } from '../components/Contact.jsx';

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
      <PageHero
        crumb="About"
        eyebrow="About Global Golden Group"
        title="Twenty-three years of building leaders and organizations"
        accent={[5, 6]}
        lede="A professional membership organization founded and led by Dr. Joumana Fakih. We support people around the world to achieve their full potential through high-quality training, consulting and coaching — to Harvard University standards."
      />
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
      <PageHero
        crumb="Programs"
        eyebrow="Programs & certifications"
        title="Learn what moves organizations forward"
        accent={[4, 5]}
        lede="AI programs, our signature leadership diploma and 100+ internationally accredited courses — in Arabic and English, in the classroom, live online, self-paced or on-site."
      >
        <div className="jump">
          <a href="#ai">AI programs</a>
          <a href="#signature">Signature diploma</a>
          <a href="#catalog">Courses &amp; certifications</a>
          <a href="#methods">Learning methods</a>
        </div>
      </PageHero>
      <AiPrograms detailed />
      <Signature />
      <Programs onOpenCourse={setCourse} />
      <Methods />
      <CtaBand title="Need a program for your whole team?" text="We tailor any program to your organization’s goals and deliver it on-site, online or blended." />
      <CourseSheet course={course} onClose={close} />
    </>
  );
}

function Consulting() {
  return (
    <>
      <PageHero
        crumb="Consulting"
        eyebrow="Consulting & coaching"
        title="Stronger organizations, built from the inside"
        accent={[0, 1]}
        lede="Strategy, structure, people and quality — we diagnose what limits your growth and work alongside your leaders until the results show."
        image="/media/events/c12.webp"
        imageAlt="Dr. Joumana Fakih facilitating a strategy session"
      />
      <Services />
      <Process />
      <Testimonials />
      <CtaBand title="Let’s talk about your organization" />
    </>
  );
}

function Impact() {
  return (
    <>
      <PageHero
        crumb="Impact"
        eyebrow="Our impact"
        title="20,000 professionals. 30 sectors. Real results."
        accent={[0, 1]}
        lede="From ministries in Oman and the UAE to the Lebanese Red Cross, international NGOs and fast-growing companies — this is what our work looks like."
      />
      <Stats />
      <Gallery />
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
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title="Let’s build your next leaders together"
        accent={[4, 5]}
        lede="Tell us about your team or your goals. We reply within one business day."
      />
      <Contact />
    </>
  );
}

export const PAGES = { home: Home, about: About, programs: ProgramsPage, consulting: Consulting, impact: Impact, contact: ContactPage };
