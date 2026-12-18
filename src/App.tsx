import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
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
// /projects/<slug> -> /work/<slug>, keeping any query string or hash.
const LegacyProjectsRedirect = () => {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={pathname.replace(/^\/projects/, '/work') + search + hash} replace />;
};

const Spashta = lazy(() => import('./pages/projects/Spashta'));
const Taftampa = lazy(() => import('./pages/projects/Taftampa'));
const Xenon = lazy(() => import('./pages/projects/Xenon'));
const Mindlabs = lazy(() => import('./pages/projects/Mindlabs'));
const PHCompass = lazy(() => import('./pages/projects/pHCompass'));
const Superatom = lazy(() => import('./pages/projects/Superatom'));
const DubaiScent = lazy(() => import('./pages/projects/DubaiScent'));
const SuperatomPlatform = lazy(() => import('./pages/projects/SuperatomPlatform'));
const MindlabsDashboard = lazy(() => import('./pages/projects/MindlabsDashboard'));

// Header, case study and footer on the shared paper background.
const CaseStudyShell = ({ children }: { children: React.ReactNode }) => (
  <div className="paper">
    <Header />
    {children}
    <Footer />
  </div>
);

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <Router>
      <div className="background text-black h-full w-full font-sans">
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
          {/* Old /projects URLs keep working: send them to the same page under /work */}
          <Route path="/projects/*" element={<LegacyProjectsRedirect />} />
          <Route path="/projects" element={<Navigate to="/work" replace />} />
          {/* Work Page Route */}
          <Route
            path="/work"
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
            path="/work/spashta"
            element={
              <CaseStudyShell>
                <Spashta />
              </CaseStudyShell>
            }
          />
          <Route
            path="/work/taftampa"
            element={
              <CaseStudyShell>
                <Taftampa />
              </CaseStudyShell>
            }
          />
          <Route
            path="/work/xenon"
            element={
              <CaseStudyShell>
                <Xenon />
              </CaseStudyShell>
            }
          />
          <Route
            path="/work/superatom-platform"
            element={
              <CaseStudyShell>
                <SuperatomPlatform />
              </CaseStudyShell>
            }
          />
          <Route
            path="/work/mindlabs-dashboard"
            element={
              <CaseStudyShell>
                <MindlabsDashboard />
              </CaseStudyShell>
            }
          />
          <Route
            path="/work/mindlabs"
            element={
              <CaseStudyShell>
                <Mindlabs />
              </CaseStudyShell>
            }
          />
          <Route
            path="/work/phcompass"
            element={
              <CaseStudyShell>
                <PHCompass />
              </CaseStudyShell>
            }
          />
          <Route
            path="/work/superatom"
            element={
              <CaseStudyShell>
                <Superatom />
              </CaseStudyShell>
            }
          />
          <Route
            path="/work/dubai-scent"
            element={
              <CaseStudyShell>
                <DubaiScent />
              </CaseStudyShell>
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
