import { BookOpen, Users, Award, Heart } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const MISSIONS = [
  {
    icon: BookOpen,
    title: 'Education & Critical Thinking',
    description: 'Equipping students with clear knowledge, direction, and decision making skills for academic and career growth.',
  },
  {
    icon: Users,
    title: 'Awareness & Opportunity Access',
    description: 'Bridging information gaps by sharing relevant opportunities, resources, and guidance often inaccessible to many students.',
  },
  {
    icon: Award,
    title: 'Leadership & Global Engagement',
    description: 'Developing confident individuals through collaboration, virtual exchange programs, and international exposure.',
  },
  {
    icon: Heart,
    title: 'Holistic Growth',
    description: 'Supporting academic, personal, and professional development to prepare youth for real-world challenges.',
  },
];

export function MissionSection() {
  return (
    <section id="mission" className="py-24 md:py-28 px-6 lg:px-8 paper-surface border-t border-[#D5CBB8]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Our Purpose"
          title="Our Mission"
          subtitle="To provide free access to awareness, guidance, and global opportunities, enabling youth to make informed decisions and grow beyond limitations."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {MISSIONS.map((mission) => {
            const Icon = mission.icon;
            return (
              <div
                key={mission.title}
                className="paper-card-hover rounded-[3px] p-8 text-center"
              >
                <div className="flex justify-center mb-5">
                  <div className="bg-[#2B2824] p-4 rounded-none rounded-tl-lg rounded-br-lg shadow-[2px_2px_0_0_#D5CBB8]">
                    <Icon className="text-[#FBF9F4]" size={28} />
                  </div>
                </div>
                <h3 className="text-[#1F1D1A] text-xl font-bold mb-2">{mission.title}</h3>
                <p className="text-[#575148] leading-relaxed">{mission.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}