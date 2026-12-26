import { ArrowRight, MessageCircle } from 'lucide-react';
import logoImage from '../../assets/logo.png';

interface HeroSectionProps {
  onJoinClick: () => void;
  onBookConsultation: () => void;
}

const TRUST_ITEMS = ['Youth led', 'Free access', 'Global exposure'];

export function HeroSection({ onJoinClick, onBookConsultation }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative paper-cover text-[#FBF9F4] py-28 px-6 lg:px-8 border-b-2 border-[#CBBFA9]"
    >
      <div className="max-w-4xl mx-auto text-center">
        <img
          src={logoImage}
          alt="Youth Awareness Network (YAN) Logo"
          width={1317}
          height={574}
          fetchPriority="high"
          decoding="async"
          className="h-10 md:h-14 w-auto mx-auto mb-3"
        />

        <h1 className="text-4xl md:text-6xl font-bold mb-3 leading-tight text-[#FBF9F4]">
          Youth Awareness Network
        </h1>

        <p className="font-accent text-xl md:text-2xl text-[#EFE9DB] mb-4">
          Connecting Youth to Opportunities, Knowledge, and Global Exposure
        </p>

        <p className="text-base sm:text-lg text-[#DDD5C5] leading-relaxed max-w-2xl mx-auto mb-8">
          A youth led platform providing free access to awareness, guidance, and global opportunities to help students grow beyond limitations.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#E5DEC9] mb-10">
          {TRUST_ITEMS.map((item, i) => (
            <span key={item} className="flex items-center gap-2">
              {i > 0 && <span className="text-[#FBF9F4]/35">·</span>}
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onBookConsultation}
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-none rounded-tl-xl rounded-br-xl font-semibold text-base hover:bg-[#20bd5a] transition-colors shadow-[4px_4px_0_0_rgba(0,0,0,0.28)]"
          >
            <MessageCircle size={20} />
            Book Free Consultation
          </button>
          <button
            onClick={onJoinClick}
            className="inline-flex items-center gap-2 bg-[#FBF9F4] text-[#262420] px-8 py-4 rounded-none rounded-tl-xl rounded-br-xl font-semibold text-base hover:bg-[#EFE9DB] transition-colors shadow-[4px_4px_0_0_rgba(0,0,0,0.28)] border border-[#D5CBB8]"
          >
            Join Our Movement
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
