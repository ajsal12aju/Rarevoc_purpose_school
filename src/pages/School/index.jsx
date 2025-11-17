import { useEffect } from 'react';
import Navigation from '../../components/layout/Navigation';
import CursorTrail from '../../components/effects/CursorTrail';
import PageLoader from '../../components/common/PageLoader';
import ScrollProgress from '../../components/common/ScrollProgress';
import Hero from './Hero';
import About from './About';
import Programs from './Programs';
import Impact from './Impact';
import SuccessStories from './SuccessStories';
import StudentTestimonials from './StudentTestimonials';
import Admissions from './Admissions';
import Contact from './Contact';
import Footer from '../../components/layout/FooterNew';
import StickyCallAction from '../../components/common/StickyCallAction';

export default function SchoolHome() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <>
      <PageLoader />
      <ScrollProgress />
      <div className="min-h-screen bg-dark-900">
        <CursorTrail />
        <Navigation />
        <Hero />
        <Programs />
        <About />
        <Impact />
        <SuccessStories />
        <StudentTestimonials />
        <Admissions />
        <Contact />
        <Footer />
        <StickyCallAction />
      </div>
    </>
  );
}
