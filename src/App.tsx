import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  // Monitor intersection or active scroll position to keep header tab highlighted dynamically as user scrolls
  useEffect(() => {
    const handleScrollState = () => {
      const sections = ['home', 'about', 'menu', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200; // Offset for sticky header heights

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setCurrentPage(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollState);
    return () => window.removeEventListener('scroll', handleScrollState);
  }, []);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrentPage(id);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#C5A059] selection:text-black">
      
      {/* Absolute Master Sticky Header bar */}
      <Header 
        currentPage={currentPage}
        setCurrentPage={handleScrollToSection}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      <main className="outline-none">
        
        {/* Hero Section */}
        <Hero 
          onExploreMenu={() => handleScrollToSection('menu')}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        {/* Heritage storytelling grid */}
        <AboutSection />

        {/* Elegant Gourmet Menu & Personal Platter Calculator */}
        <MenuSection />

        {/* Verified star distribution sentiment logs & live review entry forms */}
        <TestimonialsSection />

        {/* Maps Embed directions & Click-To-Dial Phone/WA triggers */}
        <ContactSection 
          onOpenReservation={() => setIsReservationOpen(true)}
        />

      </main>

      {/* Styled Boutique Footer with social links */}
      <Footer 
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      {/* Table Booking Overlap Controller */}
      <ReservationModal 
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />

    </div>
  );
}
