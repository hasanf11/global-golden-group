import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/manrope';
import './styles.css';
import Header from './components/Header.jsx';
import { Footer, MobileDock } from './components/Contact.jsx';
import { PAGES } from './pages/index.jsx';

const root = document.getElementById('root');
const page = root.dataset.page || 'home';
const Page = PAGES[page] || PAGES.home;

createRoot(root).render(
  <React.StrictMode>
    <a href="#main" className="skip">Skip to content</a>
    <Header page={page} />
    <main id="main">
      <Page />
    </main>
    <Footer />
    <MobileDock />
  </React.StrictMode>
);
