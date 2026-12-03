import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Story from './pages/Story.jsx';
import Memorials from './pages/Memorials.jsx';
import MemorialDetail from './pages/MemorialDetail.jsx';
import Gallery from './pages/Gallery.jsx';
import Process from './pages/Process.jsx';
import Pledge from './pages/Pledge.jsx';
import Visit from './pages/Visit.jsx';
import NotFound from './pages/NotFound.jsx';

/** Every navigation starts at the top of the new page. */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" className="site-main" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/memorials" element={<Memorials />} />
          <Route path="/memorials/:slug" element={<MemorialDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/process" element={<Process />} />
          <Route path="/pledge" element={<Pledge />} />
          <Route path="/visit" element={<Visit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
