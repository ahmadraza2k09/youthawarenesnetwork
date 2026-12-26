import { MessageCircle, BookOpen, Megaphone, Users, Award, TrendingUp } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const ACTIVITIES = [
  {
    icon: MessageCircle,
    title: 'Awareness Sessions',
    description: 'Interactive sessions covering education, careers, and scholarships to provide clear direction and informed decision making.',
  },
  {
    icon: BookOpen,
    title: 'Guidance & Resources',
    description: 'Curated content and support to help students build strong profiles and access opportunities effectively.',
  },
  {
    icon: Megaphone,
    title: 'Digital Outreach',
    description: 'Strategic online initiatives to share relevant information, opportunities, and student focused insights.',
  },
  {
    icon: Users,
    title: 'Global Exchange Programs',
    description: 'Virtual programs connecting youth internationally to promote cultural exchange and global perspective.',
  },
  {
    icon: Award,
    title: 'Community Engagement',
    description: 'Encouraging participation in meaningful initiatives and collaborative projects that create real impact.',
  },
  {
    icon: TrendingUp,
    title: 'Continuously Expanding',
    description: 'YAN is continuously expanding, with new initiatives focused on increasing access, reach, and impact.',
  },
];

export function ActivitiesSection() {
  return (
    <section id="activities" className="py-24 md:py-28 px-6 lg:px-8 paper-surface">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="What We Do"
          title="Activities & Initiatives"
          subtitle="Structured programs designed to deliver practical guidance, awareness, and global exposure to students."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {ACTIVITIES.map((activity) => {
            const Icon = activity.icon;
            return (
              <div
                key={activity.title}
                className="paper-card-hover rounded-[3px] p-8"
              >
                <div className="flex justify-center mb-5">
                  <div className="bg-[#2B2824] p-4 rounded-none rounded-tl-lg rounded-br-lg shadow-[2px_2px_0_0_#D5CBB8]">
                    <Icon className="text-[#FBF9F4]" size={28} />
                  </div>
                </div>
                <h3 className="text-[#1F1D1A] text-lg font-bold mb-2 text-center">{activity.title}</h3>
                <p className="text-[#575148] text-center leading-relaxed">{activity.description}</p>
              </div>
            );
          })}
        </div>

        <div className="paper-dark-card text-[#FBF9F4] rounded-none rounded-tl-2xl rounded-br-2xl p-8 text-center">
          <p className="text-lg">
            <span className="font-accent font-semibold">Note:</span> Our journey is just beginning. More impactful activities will be added as YAN grows and expands its reach!
          </p>
        </div>
      </div>
    </section>
  );
}