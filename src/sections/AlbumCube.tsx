import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '../contexts/ThemeContext';
import { getModeContent } from '../config';

gsap.registerPlugin(ScrollTrigger);

const AlbumCube = () => {
  const { mode } = useTheme();
  const content = getModeContent(mode);
  const projectsConfig = content.projects;

  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: '+=300%',
      scrub: 1,
      pin: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const projectIndex = Math.min(
          Math.floor(progress * 4),
          projectsConfig.projects.length - 1
        );
        setCurrentProjectIndex(projectIndex);
      },
    });

    return () => {
      st.kill();
    };
  }, [projectsConfig.projects.length]);

  const currentProject = projectsConfig.projects[currentProjectIndex];

  const isGraphicDesign = mode === 'graphic-design';
  const accentColor = isGraphicDesign ? '#e8927c' : '#00D4FF';

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ backgroundColor: '#1a1512' }}
    >
      {/* Project display */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[300px] h-[300px] rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src={currentProject.image} 
            alt={currentProject.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Project info overlay */}
      <div className="absolute bottom-12 left-12 z-20">
        <p className="font-mono-custom text-xs text-white/60 uppercase tracking-wider mb-2">
          {isGraphicDesign ? 'Project' : 'Repo'} {String(currentProject.id).padStart(2, '0')} / {String(projectsConfig.projects.length).padStart(2, '0')}
        </p>
        <h3 className="font-display text-[clamp(36px,7vw,72px)] font-extrabold text-white mb-2">
          {currentProject.title}
        </h3>
        <p className="font-mono-custom text-sm text-white/50">
          {currentProject.subtitle}
        </p>
        <div className="flex gap-2 mt-3">
          {currentProject.tags.map((tag, index) => (
            <span 
              key={index}
              className="px-3 py-1 text-xs font-mono-custom bg-white/10 rounded-full text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Progress indicator */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 z-20">
        <div className="flex flex-col gap-3">
          {projectsConfig.projects.map((project, index) => (
            <div
              key={project.id}
              className="transition-all duration-300 rounded-full"
              style={{
                width: '8px',
                height: index === currentProjectIndex ? '32px' : '8px',
                backgroundColor: index === currentProjectIndex 
                  ? accentColor
                  : 'rgba(255,255,255,0.2)',
                borderRadius: '9999px'
              }}
            />
          ))}
        </div>
      </div>

      {/* Scroll hint - Hidden on mobile (screens smaller than 768px) */}
      <div className="absolute bottom-12 right-12 z-20 hidden md:block">
        <p className="font-mono-custom text-xs text-white/40 uppercase tracking-wider">
          {projectsConfig.scrollHint}
        </p>
      </div>
    </section>
  );
};

export default AlbumCube;