import Header from './components/Header.jsx';
import { Footer, MobileDock } from './components/Contact.jsx';
import { PAGES } from './pages/index.jsx';

// The whole page for a given page id. Used by the browser (main.jsx) and by the
// build-time pre-renderer (entry-server.jsx), so both produce identical markup.
export default function Site({ page }) {
  const Page = PAGES[page] || PAGES.home;
  return (
    <>
      <Header page={page} />
      <main id="main">
        <Page />
      </main>
      <Footer />
      <MobileDock page={page} />
    </>
  );
}
