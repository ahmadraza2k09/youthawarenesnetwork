import { Menu, X, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import logoImage from '../../assets/logo.png';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  onBookConsultation: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'founder', label: 'Founder' },
  { id: 'mission', label: 'Mission' },
  { id: 'initiatives', label: 'Our Initiatives' },
  { id: 'activities', label: 'Activities' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activeSection, onNavigate, onBookConsultation }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`bg-[#262420] text-[#FBF9F4] border-b border-[#3D3831] sticky top-0 z-50 transition-shadow duration-200 ${
        scrolled ? 'shadow-lg py-3' : 'py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-3 shrink-0"
          >
            <img
              src={logoImage}
              alt="Youth Awareness Network (YAN) Logo"
              width={1317}
              height={574}
              decoding="async"
              className="h-4.5 md:h-5 w-auto object-contain"
            />
            <span className="font-semibold text-lg tracking-wide hidden sm:inline whitespace-nowrap">
              Youth Awareness Network
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3 py-2 rounded-none rounded-tl-md rounded-br-md text-sm font-medium whitespace-nowrap transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#FBF9F4] text-[#262420]'
                    : 'text-[#E4DEC9] hover:bg-[#FBF9F4]/10 hover:text-[#FBF9F4]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onBookConsultation}
              className="ml-2 px-4 py-2 rounded-none rounded-tl-lg rounded-br-lg text-sm font-semibold whitespace-nowrap bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <MessageCircle size={16} /> Book Consultation
            </button>
            <a
              href="#join"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('join');
              }}
              className="ml-2 px-4 py-2 rounded-none rounded-tl-lg rounded-br-lg text-sm font-semibold whitespace-nowrap bg-[#FBF9F4] text-[#262420] hover:bg-[#EFE9DB] transition-colors"
            >
              Join Us
            </a>
          </nav>

          <button
            type="button"
            className="xl:hidden p-2 hover:bg-[#FBF9F4]/10 rounded-[3px] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav aria-label="Mobile navigation" className="xl:hidden pb-4 flex flex-col gap-1 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookConsultation();
              }}
              className="px-4 py-3 rounded-none rounded-tl-lg rounded-br-lg text-left text-sm font-semibold bg-[#25D366] text-white flex items-center gap-2 mb-1"
            >
              <MessageCircle size={18} /> Book Consultation
            </button>
            {[...NAV_ITEMS, { id: 'join', label: 'Join Us' }].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-4 py-3 rounded-[3px] text-left text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#FBF9F4] text-[#262420]'
                    : 'text-[#E4DEC9] hover:bg-[#FBF9F4]/10'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
