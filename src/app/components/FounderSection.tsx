import { SectionHeader } from './SectionHeader';

const FOUNDER_PHOTO_URL =
  'https://res.cloudinary.com/zse1lija/image/upload/f_auto,q_auto,w_900/v1796581228/Untitled_Design_1_sko0df.png';

const FOUNDER_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ahmadraza2k09/',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/unknownraza/',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 3H8C5.239 3 3 5.239 3 8v8c0 2.761 2.239 5 5 5h8c2.761 0 5-2.239 5-5V8c0-2.761-2.239-5-5-5zm-4 13.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm5.25-8.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"
        />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/ahmadraza2k09',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    label: 'Full Portfolio',
    href: 'https://link.me/ahmad.raza',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
        <path d="M10 4h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v3.25a.75.75 0 0 1-.48.7l-7.27 2.55v.25a1.25 1.25 0 0 1-1.25 1.25h-2a1.25 1.25 0 0 1-1.25-1.25v-.25L2.48 12.95a.75.75 0 0 1-.48-.7V9a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm0 3h4V6h-4v1zm-8 7.52l6.75 2.36v.62a2.25 2.25 0 0 0 2.25 2.25h2a2.25 2.25 0 0 0 2.25-2.25v-.62L22 14.52V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4.48z" />
      </svg>
    ),
  },
];

export function FounderSection() {
  return (
    <section id="founder" className="scroll-mt-20 py-24 md:py-28 px-6 lg:px-8 paper-surface-alt border-t border-[#D5CBB8]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Founder's Message"
          title="About the Founder"
          subtitle="Meet the vision and commitment driving Youth Awareness Network forward."
        />

        <div className="max-w-5xl mx-auto paper-card rounded-none rounded-tl-2xl rounded-br-2xl p-6 sm:p-8 md:p-10">
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
            {/* Founder Portrait (Matted archival photo style) */}
            <div className="md:col-span-5">
              <div className="max-w-xs mx-auto md:max-w-none w-full bg-[#EFE9DB] p-2.5 rounded-[3px] border border-[#CFC3AE] shadow-[3px_3px_0_0_#DDD3C0]">
                <div className="aspect-[3/4] w-full rounded-[2px] overflow-hidden bg-[#E5DEC9] border border-[#D5CBB8]">
                  <img
                    src={FOUNDER_PHOTO_URL}
                    alt="Muhammad Ahmad Raza — Founder of Youth Awareness Network"
                    width={900}
                    height={1189}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Single Paragraph Bio & Formal Links */}
            <div className="md:col-span-7">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#1F1D1A] mb-1">
                Muhammad Ahmad Raza
              </h3>
              <p className="text-sm font-medium text-[#5C554B] mb-5">
                Founder, Youth Awareness Network · Pakistan
              </p>

              <p className="text-[#3B3630] text-base sm:text-[17px] leading-relaxed">
                <strong className="text-[#1F1D1A] font-semibold">Muhammad Ahmad Raza</strong> is a 17-year-old student, youth leader, and technology enthusiast from Pakistan. He is the founder of <strong className="text-[#1F1D1A] font-semibold">Youth Awareness Network (YAN)</strong>, built on a simple belief: every young person should have access to knowledge, opportunities, and the tools they need to grow. He has also founded{' '}
                <a
                  href="https://www.ahmadmart.store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1F1D1A] underline decoration-[#2B2824]/45 underline-offset-4 hover:text-[#2B2824] hover:decoration-[#2B2824] transition-colors"
                >
                  Ahmad Mart
                </a>
                , a zero-commission marketplace supporting small sellers, and{' '}
                <a
                  href="https://credento.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1F1D1A] underline decoration-[#2B2824]/45 underline-offset-4 hover:text-[#2B2824] hover:decoration-[#2B2824] transition-colors"
                >
                  Credento
                </a>
                , a student networking platform that helps young people connect, share their abilities, and collaborate with like-minded peers. His vision is to use <strong className="text-[#1F1D1A] font-semibold">knowledge, technology, and collaboration to turn opportunities into real change</strong>, especially for young people and organisations who may not have easy access to them. Ahmad has been recognised as a <strong className="text-[#1F1D1A] font-semibold">Top 100 Emerging Innovator by the University of Delaware</strong> and a <strong className="text-[#1F1D1A] font-semibold">Top 100 Global Student Leader by Volunteer Force Pakistan</strong>, and he is also an alumnus of the <strong className="text-[#1F1D1A] font-semibold">U.S. Department of State’s English Access Microscholarship Program</strong>. Through YAN, he continues to learn, build, and create opportunities for others.
              </p>

              <div className="mt-6 pt-5 border-t border-[#D5CBB8] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#5C554B]">
                  Official Profiles &amp; Portfolio
                </span>
                <div className="flex items-center gap-2.5">
                  {FOUNDER_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className="inline-flex items-center justify-center w-10 h-10 bg-[#2B2824] text-[#FBF9F4] rounded-none rounded-tl-lg rounded-br-lg hover:bg-[#1A1815] transition-colors shadow-[2px_2px_0_0_#D5CBB8]"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
