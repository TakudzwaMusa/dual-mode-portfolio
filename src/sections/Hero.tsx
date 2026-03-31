import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Play, Calendar, Code, Palette, Briefcase, User, Menu, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { getModeContent } from '../config';

const ThemeToggle = () => {
  const { mode, toggleMode } = useTheme();
  const [hasInteracted, setHasInteracted] = useState(false);

  return (
    <button
      onClick={() => {
        toggleMode();
        setHasInteracted(true);
      }}
      style={{
        position: 'relative',
        width: '100px',
        height: '36px',
        borderRadius: '18px',
        background: 'rgba(255,255,255,0.1)',
        border: '1px solid rgba(255,255,255,0.2)',
        cursor: 'pointer',
        overflow: 'hidden',
        backdropFilter: 'blur(8px)',
        animation: !hasInteracted ? 'pulse 2s ease-in-out infinite' : 'none',
        boxShadow: !hasInteracted ? '0 0 0 0 rgba(0,212,255,0.4)' : 'none'
      }}
    >
      <div style={{
        position: 'absolute',
        top: '2px',
        left: mode === 'software-developer' ? '52px' : '2px',
        width: '46px',
        height: '30px',
        borderRadius: '15px',
        background: mode === 'graphic-design' ? '#e8927c' : '#00D4FF',
        transition: 'left 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 10px',
        pointerEvents: 'none'
      }}>
        <Palette style={{ width: '16px', height: '16px', color: 'white', opacity: mode === 'graphic-design' ? 1 : 0.4 }} />
        <Code style={{ width: '16px', height: '16px', color: 'white', opacity: mode === 'software-developer' ? 1 : 0.4 }} />
      </div>
      
      <style>{`
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(0, 212, 255, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(0, 212, 255, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(0, 212, 255, 0);
          }
        }
      `}</style>
    </button>
  );
};

const Hero = () => {
  const { mode } = useTheme();
  const content = getModeContent(mode);
  const heroConfig = content.hero;

  const navRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const toggleRef = useRef<HTMLDivElement>(null);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showHandHint, setShowHandHint] = useState(true);
  
  const TARGET_TEXT = heroConfig.decodeText;
  const CHARS = heroConfig.decodeChars || 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
  const [displayText, setDisplayText] = useState(TARGET_TEXT);

  // Check screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Hand hint timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHandHint(false);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  // Decoding animation
  useEffect(() => {
    let iteration = 0;
    const maxIterations = TARGET_TEXT.length * 8;

    const interval = setInterval(() => {
      setDisplayText(() => {
        return TARGET_TEXT.split('')
          .map((_, index) => {
            if (index < iteration / 8) {
              return TARGET_TEXT[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('');
      });

      iteration += 1;

      if (iteration >= maxIterations) {
        clearInterval(interval);
        setDisplayText(TARGET_TEXT);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [mode, TARGET_TEXT, CHARS]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.3 }
      );

      gsap.fromTo(
        toggleRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.5 }
      );

      gsap.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 1.5 }
      );
    });

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'play': return <Play className="w-3.5 h-3.5" />;
      case 'calendar': return <Calendar className="w-3.5 h-3.5" />;
      case 'code': return <Code className="w-3.5 h-3.5" />;
      case 'palette': return <Palette className="w-3.5 h-3.5" />;
      case 'briefcase': return <Briefcase className="w-3.5 h-3.5" />;
      case 'user': return <User className="w-3.5 h-3.5" />;
      default: return <User className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: '#1a1512'
      }}
    >
      {/* Background image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${heroConfig.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, transparent 0%, rgba(26,21,18,0.3) 50%, rgba(26,21,18,0.9) 100%)'
        }} />
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        style={{
          position: 'fixed',
          top: '20px',
          left: '20px',
          zIndex: 100,
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(12px)',
          borderRadius: '12px',
          padding: '10px',
          border: '1px solid rgba(255,255,255,0.2)',
          cursor: 'pointer',
          display: isMobile ? 'flex' : 'none',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {isMobileMenuOpen ? (
          <X style={{ width: '20px', height: '20px', color: 'white' }} />
        ) : (
          <Menu style={{ width: '20px', height: '20px', color: 'white' }} />
        )}
      </button>

      {/* Navigation pill - Desktop */}
      <nav
        ref={navRef}
        style={{
          position: 'fixed',
          top: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(12px)',
          borderRadius: '9999px',
          padding: '8px',
          display: isMobile ? 'none' : 'block'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {heroConfig.navItems.map((item) => (
            <button
              key={item.sectionId}
              onClick={() => scrollToSection(item.sectionId)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                fontSize: '12px',
                fontFamily: 'JetBrains Mono, monospace',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'rgba(255,255,255,0.8)',
                background: 'transparent',
                border: 'none',
                borderRadius: '9999px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              {getIcon(item.icon)}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {isMobile && isMobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 90,
            background: 'rgba(0,0,0,0.95)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          {heroConfig.navItems.map((item) => (
            <button
              key={item.sectionId}
              onClick={() => scrollToSection(item.sectionId)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 24px',
                fontSize: '18px',
                fontFamily: 'JetBrains Mono, monospace',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'white',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                cursor: 'pointer',
                width: '200px',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
            >
              {getIcon(item.icon)}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Theme Toggle with Hand Hint - Centered Below */}
      <div
        ref={toggleRef}
        style={{ 
          position: 'fixed', 
          top: '20px', 
          right: '20px', 
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <ThemeToggle />
        {showHandHint && (
          <div style={{
            marginTop: '8px',
            fontSize: '24px',
            animation: 'slideLeftRight 1s ease-in-out infinite, fadeOut 0.5s ease 5.5s forwards',
            pointerEvents: 'none',
            zIndex: 60,
            textAlign: 'center'
          }}>
            👆
          </div>
        )}
      </div>

      {/* Logo / Brand */}
      <div style={{ 
        position: 'absolute', 
        top: '24px', 
        left: isMobile ? '80px' : '32px',
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: mode === 'graphic-design' ? 'rgba(232,146,124,0.2)' : 'rgba(0,212,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {mode === 'graphic-design' ? (
              <Palette style={{ width: '16px', height: '16px', color: '#e8927c' }} />
            ) : (
              <Code style={{ width: '16px', height: '16px', color: '#00D4FF' }} />
            )}
          </div>
          <span style={{ 
            fontFamily: 'Inter, sans-serif', 
            fontSize: isMobile ? '16px' : '18px', 
            fontWeight: 800, 
            color: 'white',
            display: isMobile ? 'none' : 'block'
          }}>
            {heroConfig.brandName}
          </span>
        </div>
      </div>

      {/* Hero content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: '100%',
        paddingBottom: isMobile ? '60px' : '80px',
        paddingLeft: '16px',
        paddingRight: '16px',
        textAlign: 'center'
      }}>
        {/* Main title */}
        <h1 style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: isMobile ? 'clamp(32px, 10vw, 48px)' : 'clamp(48px, 12vw, 120px)',
          fontWeight: 'bold',
          color: 'white',
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
          marginBottom: '16px',
          wordWrap: 'break-word',
          maxWidth: '100%'
        }}>
          {displayText}
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: isMobile ? '10px' : '14px',
            color: 'rgba(255,255,255,0.7)',
            textTransform: 'uppercase',
            letterSpacing: isMobile ? '0.2em' : '0.3em',
            marginBottom: '32px',
            padding: '0 16px'
          }}
        >
          {heroConfig.subtitle}
        </p>

        {/* CTA Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: '12px',
          flexDirection: isMobile ? 'column' : 'row',
          width: isMobile ? '100%' : 'auto',
          maxWidth: isMobile ? '280px' : 'none'
        }}>
          <button
            onClick={() => scrollToSection(heroConfig.ctaPrimaryTarget)}
            style={{
              padding: isMobile ? '12px 24px' : '12px 32px',
              background: 'white',
              color: 'black',
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '12px' : '14px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              borderRadius: '9999px',
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
              width: isMobile ? '100%' : 'auto'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {heroConfig.ctaPrimary}
          </button>
          <button
            onClick={() => scrollToSection(heroConfig.ctaSecondaryTarget)}
            style={{
              padding: isMobile ? '12px 24px' : '12px 32px',
              background: 'transparent',
              color: 'white',
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '12px' : '14px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              borderRadius: '9999px',
              border: '1px solid rgba(255,255,255,0.3)',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
              width: isMobile ? '100%' : 'auto'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {heroConfig.ctaSecondary}
          </button>
        </div>
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideLeftRight {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(10px);
          }
        }
        
        @keyframes fadeOut {
          to {
            opacity: 0;
            visibility: hidden;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;