import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/manrope';
// Logo lettering (matches the Global Golden Group logo)
import '@fontsource/montserrat/latin-600.css';
// Arabic fonts: unicode-range subsets, so browsers only download them when Arabic text is shown.
import '@fontsource-variable/el-messiri/index.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import './styles.css';
import { isAr } from './data.js';
import Site from './App.jsx';
import { enableEmailCopy } from './effects/mailCopy.js';

const root = document.getElementById('root');
const page = root.dataset.page || 'home';
document.documentElement.lang = isAr ? 'ar' : 'en';
document.documentElement.dir = isAr ? 'rtl' : 'ltr';

const app = (
  <React.StrictMode>
    <Site page={page} />
  </React.StrictMode>
);

// Pages are pre-rendered to HTML at build time (SEO); the browser takes them over.
enableEmailCopy();

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
