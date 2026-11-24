import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/manrope';
import './styles.css';
import { isAr, ui } from './data.js';
import Header from './components/Header.jsx';
import { Footer, MobileDock } from './components/Contact.jsx';
import { PAGES } from './pages/index.jsx';

const root = document.getElementById('root');
const page = root.dataset.page || 'home';
const Page = PAGES[page] || PAGES.home;

const html = document.documentElement;
html.lang = isAr ? 'ar' : 'en';
html.dir = isAr ? 'rtl' : 'ltr';
if (ui.titles?.[page]) document.title = ui.titles[page];
// Arabic fonts are only downloaded when the Arabic version is shown.
if (isAr) {
  import('@fontsource-variable/el-messiri/index.css');
  import('@fontsource/ibm-plex-sans-arabic/arabic-400.css');
  import('@fontsource/ibm-plex-sans-arabic/arabic-500.css');
  import('@fontsource/ibm-plex-sans-arabic/arabic-600.css');
  import('@fontsource/ibm-plex-sans-arabic/arabic-700.css');
}

createRoot(root).render(
  <React.StrictMode>
    <a href="#main" className="skip">{ui.skip}</a>
    <Header page={page} />
    <main id="main">
      <Page />
    </main>
    <Footer />
    <MobileDock />
  </React.StrictMode>
);
