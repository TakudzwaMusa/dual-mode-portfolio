import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { getModeContent } from '../config';

gsap.registerPlugin(ScrollTrigger);

const TourSchedule = () => {
  const { mode } = useTheme();
  const content = getModeContent(mode);
  const experienceConfig = content.experience;

  // Null check: if config is empty, do not render
  if (experienceConfig.experiences.length === 0 && !experienceConfig.sectionTitle) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeExperience, setActiveExperience] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => setIsVisible(true),
    });

    scrollTriggerRef.current = st;

    return () => {
      st.kill();
    };
  }, []);

  useEffect(() => {
    if (!isVisible || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.tour-item') || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isVisible]);

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'current':
        return { 
          text: experienceConfig.statusLabels.current, 
          color: mode === 'graphic-design' ? 'text-orange-600 bg-orange-100' : 'text-emerald-600 bg-emerald-100' 
        };
      case 'completed':
        return { 
          text: experienceConfig.statusLabels.completed, 
          color: 'text-gray-600 bg-gray-100' 
        };
      case 'upcoming':
        return { 
          text: experienceConfig.statusLabels.upcoming, 
          color: mode === 'graphic-design' ? 'text-amber-600 bg-amber-100' : 'text-blue-600 bg-blue-100' 
        };
      default:
        return { 
          text: experienceConfig.statusLabels.default, 
          color: 'text-gray-600 bg-gray-100' 
        };
    }
  };

  const EXPERIENCES = experienceConfig.experiences;

  // Theme-aware background color
  const sectionBgColor = mode === 'graphic-design' ? '#f5e6d3' : '#9DC4FF';

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full min-h-screen py-20 overflow-hidden"
      style={{ backgroundColor: sectionBgColor }}
    >
      {/* Rotating spinner image */}
      {experienceConfig.spinnerImage && (
        <div className="absolute top-20 right-20 w-64 h-64 md:w-80 md:h-80 z-10 opacity-80">
          <img
            src={experienceConfig.spinnerImage}
            alt="Spinner"
            className="w-full h-full animate-spin-slow"
          />
        </div>
      )}

      {/* Content container */}
      <div ref={contentRef} className="relative z-20 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16">
          <p className="font-mono-custom text-xs text-[#1F1F1F]/60 uppercase tracking-wider mb-2">
            {experienceConfig.sectionLabel}
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-[#1F1F1F]">
            {experienceConfig.sectionTitle}
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Experience preview */}
          {EXPERIENCES.length > 0 && (
            <div className="hidden lg:flex lg:items-center">
              <div className="sticky top-32 w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#1F1F1F]/10">
                <img
                  src={EXPERIENCES[activeExperience]?.image}
                  alt={EXPERIENCES[activeExperience]?.company}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />

                {/* Experience info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#1F1F1F] to-transparent">
                  <p className="font-display text-2xl text-white">
                    {EXPERIENCES[activeExperience]?.company}
                  </p>
                  <p className="font-mono-custom text-sm text-white/70">
                    {EXPERIENCES[activeExperience]?.title}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Right: Experience list */}
          <div className="space-y-4">
            {EXPERIENCES.map((exp, index) => {
              const status = getStatusLabel(exp.status);

              return (
                <div
                  key={exp.id}
                  className="tour-item group relative p-6 rounded-xl bg-white/50 backdrop-blur-sm border border-[#1F1F1F]/10 hover:bg-white/80 transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setActiveExperience(index)}
                  onMouseLeave={() => setActiveExperience(0)}
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Date */}
                    <div className="flex-shrink-0 w-28">
                      <p className="font-mono-custom text-2xl font-bold text-[#1F1F1F]">
                        {exp.date.split('.').slice(1).join('.')}
                      </p>
                      <p className="font-mono-custom text-xs text-[#1F1F1F]/50">
                        {exp.date.split('.')[0]}
                      </p>
                    </div>

                    {/* Company info */}
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase className="w-4 h-4 text-[#1F1F1F]/50" />
                        <span className="font-display text-lg text-[#1F1F1F]">
                          {exp.company}
                        </span>
                      </div>
                      <p className="text-sm text-[#1F1F1F]/60 ml-6">
                        {exp.title}
                      </p>
                    </div>

                    {/* Time */}
                    <div className="flex items-center gap-2 text-[#1F1F1F]/60">
                      <Calendar className="w-4 h-4" />
                      <span className="font-mono-custom text-sm">{exp.time}</span>
                    </div>

                    {/* Status badge */}
                    <div className="flex-shrink-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                        {status.text}
                      </span>
                    </div>

                    {/* Action button */}
                    <div className="flex-shrink-0">
                      {exp.status === 'current' ? (
                        <button className="flex items-center gap-2 px-4 py-2 bg-[#1F1F1F] text-white rounded-full text-sm font-medium hover:bg-[#1F1F1F]/80 transition-colors">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{experienceConfig.viewButtonText}</span>
                        </button>
                      ) : (
                        <button className="flex items-center gap-2 px-4 py-2 border border-[#1F1F1F]/20 text-[#1F1F1F]/60 rounded-full text-sm hover:border-[#1F1F1F]/40 transition-colors">
                          <ExternalLink className="w-4 h-4" />
                          <span>{experienceConfig.detailsButtonText}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Description (visible on hover) */}
                  <div className="mt-3 pt-3 border-t border-[#1F1F1F]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm text-[#1F1F1F]/70">
                      {exp.description}
                    </p>
                  </div>

                  {/* Hover indicator */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-[#1F1F1F] rounded-full group-hover:h-12 transition-all duration-300" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="font-mono-custom text-sm text-[#1F1F1F]/60 mb-4">
            {experienceConfig.bottomNote}
          </p>
          <button className="px-8 py-4 bg-[#1F1F1F] text-white font-display text-sm uppercase tracking-wider rounded-full hover:bg-[#1F1F1F]/80 transition-colors">
            {experienceConfig.bottomCtaText}
          </button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1F1F1F]/20 to-transparent" />
    </section>
  );
};

export default TourSchedule;
