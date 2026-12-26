import { Users, Award, TrendingUp } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const PILLARS = [
  {
    icon: Users,
    title: 'Youth Led',
    description: 'Driven by young individuals who understand real challenges, ensuring relevant solutions and authentic impact.',
  },
  {
    icon: Award,
    title: 'Action Oriented',
    description: 'Focused on delivering practical awareness, structured guidance, and real opportunities, not just ideas.',
  },
  {
    icon: TrendingUp,
    title: 'Growth Focused',
    description: 'Committed to supporting academic, personal, and professional development through continuous learning and exposure.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-28 px-6 lg:px-8 paper-surface">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Who We Are"
          title="About Us"
          subtitle="Discover the story behind our mission to empower and inspire the next generation."
        />

        <div className="paper-card border-l-4 border-l-[#2B2824] p-6 sm:p-8 md:p-10 rounded-none rounded-tl-2xl rounded-br-2xl mb-12 sm:mb-16 max-w-4xl mx-auto">
          <p className="text-[#3B3630] text-base sm:text-lg mb-4 leading-relaxed text-center">
            <span className="text-[#1F1D1A] font-semibold">Youth Awareness Network (YAN)</span> is a youth led initiative providing free guidance, awareness, and global opportunities for students to build strong career paths.
          </p>
          <p className="font-accent text-[#2B2824] text-xl sm:text-2xl font-semibold text-center">
            Lead by Youth to Lead Youth
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="paper-card-hover rounded-[3px] p-8 text-center"
              >
                <div className="flex justify-center mb-6">
                  <div className="bg-[#2B2824] p-4 rounded-none rounded-tl-lg rounded-br-lg shadow-[2px_2px_0_0_#D5CBB8]">
                    <Icon className="text-[#FBF9F4]" size={32} />
                  </div>
                </div>
                <h3 className="text-[#1F1D1A] text-xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-[#575148] leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}