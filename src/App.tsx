import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import ScrollToTop from './components/ScrollToTop';
import IntroAnimation from './components/IntroAnimation';
import TravelCat from './components/TravelCat';
import Header from './sections/Header';
import Hero from './sections/Hero';
import './assets/wilkysta.ttf';
import './index.css';
// import Projects from './sections/Projects2';
import Footer from './sections/Footer';
import DesignProjectV2 from './sections/DesignProjectV2';
import AboutTeaser from './sections/AboutTeaser';
// import WhatIDo from './sections/WhatIDo';
import Testimonials from './sections/Testimonials';
// import ProjectDetails from './pages/ProjectDetails';
// import Hero2 from './sections/Hero2';

// Every route past the landing page is lazy — each becomes its own chunk
// fetched on navigation, instead of all of them (plus every case-study
// page's content) sitting in the one bundle every visitor downloads just to
// see the homepage. The home route's own sections stay eager since that's
// the page almost everyone lands on first.
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Resume = lazy(() => import('./pages/Resume'));
const Spashta = lazy(() => import('./pages/projects/Spashta'));
const Taftampa = lazy(() => import('./pages/projects/Taftampa'));
const Xenon = lazy(() => import('./pages/projects/Xenon'));
const Mindlabs = lazy(() => import('./pages/projects/Mindlabs'));
const PHCompass = lazy(() => import('./pages/projects/pHCompass'));
const Superatom = lazy(() => import('./pages/projects/Superatom'));
const DubaiScent = lazy(() => import('./pages/projects/DubaiScent'));

function App() {
  // Cursor spotlight on the background grid — page (not viewport) coordinates
  // so the peach circle stays put under the cursor as the page scrolls.
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--mx', `${e.pageX}px`);
      document.documentElement.style.setProperty('--my', `${e.pageY}px`);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <Router>
      <div className="background text-black h-full w-full font-sans">
        <div className="cursor-spotlight" aria-hidden="true" />
        <div className="relative z-[1]">
        <ScrollToTop />
        <IntroAnimation />
        <Suspense fallback={null}>
        <Routes>
          {/* Landing Page Route */}
          <Route
            path="/"
            element={
              <>
                <Header />
                <Hero />
                <DesignProjectV2 />
                <AboutTeaser />
                {/* <WhatIDo /> */}
                {/* <Projects /> */}
                {/* <Hero2 /> */}
                <Testimonials />
                <Footer />
                <TravelCat />
              </>
            }
          />
          {/* About Page Route */}
          <Route
            path="/about"
            element={
              <>
                <Header />
                <About />
                <Footer />
              </>
            }
          />
          {/* Contact Page Route */}
          <Route
            path="/contact"
            element={
              <>
                <Header />
                <Contact />
                <Footer />
              </>
            }
          />
          {/* Resume Page Route */}
          <Route
            path="/resume"
            element={
              <>
                <Header />
                <Resume />
              </>
            }
          />
          {/* Projects Page Route */}
          <Route
            path="/projects"
            element={
              <>
                <Header />
                <ProjectsPage />
                <Footer />
              </>
            }
          />
          {/* Individual Project Pages */}
          <Route
            path="/projects/spashta"
            element={
              <>
                <Header />
                <Spashta />
                <Footer />
              </>
            }
          />
          <Route
            path="/projects/taftampa"
            element={
              <>
                <Header />
                <Taftampa />
                <Footer />
              </>
            }
          />
          <Route
            path="/projects/xenon"
            element={
              <>
                <Header />
                <Xenon />
                <Footer />
              </>
            }
          />
          <Route
            path="/projects/mindlabs"
            element={
              <>
                <Header />
                <Mindlabs />
                <Footer />
              </>
            }
          />
          <Route
            path="/projects/phcompass"
            element={
              <>
                <Header />
                <PHCompass />
                <Footer />
              </>
            }
          />
          <Route
            path="/projects/superatom"
            element={
              <>
                <Header />
                <Superatom />
                <Footer />
              </>
            }
          />
          <Route
            path="/projects/dubai-scent"
            element={
              <>
                <Header />
                <DubaiScent />
                <Footer />
              </>
            }
          />
        </Routes>
        </Suspense>
        </div>
      </div>
    </Router>
    </MotionConfig>
  );
}

export default App;
