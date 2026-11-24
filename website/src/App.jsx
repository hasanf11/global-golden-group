import { useCallback, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import {
  Stats, About, Signature, AiPmp, Programs, CourseSheet, Services, Methods,
  Impact, Reels, Testimonials, Membership,
} from './components/Sections.jsx';
import { Contact, Footer, MobileDock } from './components/Contact.jsx';

export default function App() {
  const [course, setCourse] = useState(null);
  const [interest, setInterest] = useState('');

  const enquire = useCallback((what) => {
    setInterest(what);
    requestAnimationFrame(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }));
  }, []);
  const closeCourse = useCallback(() => setCourse(null), []);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Signature onEnquire={enquire} />
        <AiPmp />
        <Programs onOpenCourse={setCourse} />
        <Services />
        <Methods />
        <Impact />
        <Testimonials />
        <Reels />
        <Membership />
        <Contact interest={interest} setInterest={setInterest} />
      </main>
      <Footer />
      <MobileDock />
      <CourseSheet course={course} onClose={closeCourse} onEnquire={enquire} />
    </>
  );
}
