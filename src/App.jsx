
import { Suspense, lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import AboutMe from './components/About';
import Contact from './components/Contact';
import Loader from './components/Loader';
import { ScrollTimeline } from './components/lightswind/scroll-timeline';
import SEO from './components/SEO';

const Projects = lazy(() => import('./components/Projects'));
const Certificates = lazy(() => import('./components/Certificates'));
const Skills = lazy(() => import("./components/Skills"));

const App = () => {
  return (
    <HelmetProvider>
      <SEO 
        title="Mubashar Ali | AI Engineer" 
        description="Portfolio of Mubashar Ali, an AI Engineer focused on Computer Vision, NLP, and Generative AI systems." 
        name="Mubashar Ali" 
        type="website" 
      />
      <div className="font-poppins">
        <Navbar />
        <Banner />
        <ScrollTimeline/>
        <AboutMe />
        <Suspense fallback={<div className="h-96 flex items-center justify-center"><Loader /></div>}>
          <Skills />
          <Projects />
          <Certificates />
        </Suspense>
        <Contact />
        {/* Testimonials and chatbot are not rendered because their content is not sourced from the provided CV. */}
      </div>
    </HelmetProvider>
  );
};

export default App;

