import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FounderSection } from './components/FounderSection';
import { MissionSection } from './components/MissionSection';
import { InitiativesSection } from './components/InitiativesSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { JoinSection } from './components/JoinSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { WebsiteRequestModal } from './components/WebsiteRequestModal';

const SECTION_IDS = ['home', 'about', 'founder', 'mission', 'initiatives', 'activities', 'join', 'contact', 'faq'] as const;
const DEFAULT_TITLE = 'Youth Awareness Network (YAN) — Free Youth Guidance & Opportunities';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [isWebsiteModalOpen, setIsWebsiteModalOpen] = useState(false);

  const scrollToSection = (sectionId: string, behavior: ScrollBehavior = 'smooth') => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({ top: offsetPosition, behavior });
      setActiveSection(sectionId);
    }
  };

  const handleOpenConsultation = () => {
    if (window.location.hash !== '#consultation') {
      window.history.pushState(null, '', '#consultation');
    }
    setIsConsultationModalOpen(true);
  };

  const handleCloseConsultation = () => {
    if (window.location.hash === '#consultation' || window.location.hash === '#book-consultation') {
      window.history.pushState(null, '', window.location.pathname);
    }
    setIsConsultationModalOpen(false);
  };

  const handleOpenWebsiteRequest = () => {
    if (window.location.hash !== '#website-request') {
      window.history.pushState(null, '', '#website-request');
    }
    setIsWebsiteModalOpen(true);
  };

  const handleCloseWebsiteRequest = () => {
    if (
      window.location.hash === '#website-request' ||
      window.location.hash === '#request-website' ||
      window.location.hash === '#digitizing-for-all' ||
      window.location.hash === '#digital-solution'
    ) {
      window.history.pushState(null, '', window.location.pathname);
    }
    setIsWebsiteModalOpen(false);
  };

  useEffect(() => {
    const checkUrlForModals = () => {
      const hash = window.location.hash.toLowerCase();
      const search = window.location.search.toLowerCase();
      const pathname = window.location.pathname.toLowerCase();

      if (
        hash === '#consultation' ||
        hash === '#book-consultation' ||
        search.includes('consultation=true') ||
        pathname.endsWith('/consultation')
      ) {
        setIsConsultationModalOpen(true);
      }

      if (
        hash === '#website-request' ||
        hash === '#request-website' ||
        hash === '#digitizing-for-all' ||
        hash === '#digital-solution' ||
        search.includes('website=true') ||
        search.includes('digitizing=true') ||
        pathname.endsWith('/website-request') ||
        pathname.endsWith('/digitizing-for-all')
      ) {
        setIsWebsiteModalOpen(true);
      }

      const targetSection = hash.replace(/^#/, '');
      if ((SECTION_IDS as readonly string[]).includes(targetSection)) {
        requestAnimationFrame(() => scrollToSection(targetSection, 'auto'));
      }
    };

    checkUrlForModals();
    window.addEventListener('hashchange', checkUrlForModals);
    window.addEventListener('popstate', checkUrlForModals);

    return () => {
      window.removeEventListener('hashchange', checkUrlForModals);
      window.removeEventListener('popstate', checkUrlForModals);
    };
  }, []);

  useEffect(() => {
    if (isConsultationModalOpen) {
      document.title = 'Book Free Consultation | Youth Awareness Network (YAN)';
    } else if (isWebsiteModalOpen) {
      document.title = 'Digitizing for All — Request Free Digital Solution | Youth Awareness Network';
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [isConsultationModalOpen, isWebsiteModalOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of SECTION_IDS) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#1F1D1A] font-sans">
      <Header
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onBookConsultation={handleOpenConsultation}
      />

      <main>
        <HeroSection
          onJoinClick={() => scrollToSection('join')}
          onBookConsultation={handleOpenConsultation}
        />
        <AboutSection />
        <FounderSection />
        <MissionSection />
        <InitiativesSection
          onBookConsultation={handleOpenConsultation}
          onOpenWebsiteRequest={handleOpenWebsiteRequest}
        />
        <ActivitiesSection />
        <JoinSection onContactClick={() => scrollToSection('contact')} />
        <ContactSection />
        <FaqSection />
      </main>

      <Footer />

      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={handleCloseConsultation}
      />

      <WebsiteRequestModal
        isOpen={isWebsiteModalOpen}
        onClose={handleCloseWebsiteRequest}
      />
    </div>
  );
}