import { ChevronDown } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const FAQS = [
  {
    question: 'What is Youth Awareness Network (YAN)?',
    answer:
      'Youth Awareness Network (YAN) is a youth-led organization based in Pakistan, founded by Muhammad Ahmad Raza, dedicated to empowering students and young individuals through free educational awareness, 1-on-1 career and scholarship guidance, and global opportunities.',
  },
  {
    question: 'What is the official website of Youth Awareness Network?',
    answer:
      'The official website of Youth Awareness Network (YAN) is https://www.youthawarenessnetwork.org/. All official YAN initiatives, consultation bookings, digital solution requests, and announcements are hosted on this domain.',
  },
  {
    question: 'Are YAN consulting sessions and programs completely free?',
    answer:
      'Yes. Youth Awareness Network provides free access to 1-on-1 consulting and awareness sessions covering scholarships, financial aid, profile and resume building, career guidance, and virtual exchange programs, alongside free platforms like Ready To Apply and SDGs Explorer.',
  },
  {
    question: 'Who is eligible for the Digitizing for All initiative?',
    answer:
      'Through Digitizing for All, YAN provides free website development, customized management systems, responsive digital solutions, and technical support to small businesses, educational institutions, hospitals and clinics, and NGOs and community organizations worldwide.',
  },
  {
    question: 'How can students and volunteers join or contact Youth Awareness Network?',
    answer:
      'Students, young professionals, and volunteers can apply directly through the Join Us application form on this website, reach out via Email (youthawarenessnetwork@gmail.com) or WhatsApp (+92 340 5463601), or connect with YAN on LinkedIn, Instagram, Facebook, and YouTube.',
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 border-t border-gray-200"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Clear answers about Youth Awareness Network (YAN), our official portal, free programs, and Digitizing for All."
          titleId="faq-heading"
        />

        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group bg-white rounded-[3px] border border-gray-200 px-5 sm:px-6 py-4 transition-shadow hover:shadow-sm"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-[#1F2937] text-base sm:text-lg [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  size={20}
                  className="text-gray-500 flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 pt-3 border-t border-gray-100 text-gray-600 text-sm sm:text-base leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
