interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  titleId?: string;
}

export function SectionHeader({ eyebrow, title, subtitle, titleId }: SectionHeaderProps) {
  return (
    <div className="text-center mb-16 max-w-2xl mx-auto">
      <span className="font-accent block text-sm font-semibold uppercase tracking-widest text-[#5C554B] mb-2">
        {eyebrow}
      </span>
      <h2 id={titleId} className="text-4xl md:text-5xl font-bold text-[#1F1D1A] mb-3">
        {title}
      </h2>
      <div className="w-12 h-[2px] bg-[#2B2824]/30 mx-auto mb-4" aria-hidden="true" />
      <p className="text-lg text-[#575148] leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}
