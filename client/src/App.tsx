import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChoose from './components/WhyChoose';
import WorkshopDetails from './components/WorkshopDetails';
import LearningOutcomes from './components/LearningOutcomes';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import FaqAccordion from './components/FaqAccordion';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="bg-black text-white relative min-h-screen overflow-x-hidden">
      
      {/* Global Apple-Inspired Silver Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle square box grid across the entire page */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.55]" />
        
        {/* Radial spotlight effect behind the hero section */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[180%] h-[120vh] bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.06),transparent_65%)]" />
        
        {/* Distant fade to blur/fade grid lines towards the bottom */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_30%,rgba(0,0,0,0.4)_70%,#000000_96%)]" />
      </div>

      <div className="relative z-10">
        {/* Sticky Top Navbar */}
        <Navbar />

      {/* Main Sections */}
      <main>
        {/* 1. Hero & Stats */}
        <Hero />

        {/* 2. Why Choose Us */}
        <WhyChoose />

        {/* 3. Details info */}
        <WorkshopDetails />

        {/* 4. Outcomes */}
        <LearningOutcomes />

        {/* 5. Course Timeline */}
        <Timeline />

        {/* 6. Testimonials */}
        <Testimonials />

        {/* 7. FAQs */}
        <FaqAccordion />

        {/* 8. Registration Form */}
        <RegistrationForm />
      </main>

      {/* Footer */}
      <Footer />
      
      </div> {/* Close relative z-10 */}
    </div>
  );
};

export default App;
