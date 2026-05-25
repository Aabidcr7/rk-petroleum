import React, { useState, useEffect, useRef } from 'react';
import { Globe, Home } from 'lucide-react';
import { PageId } from '../types';
import { gsap } from 'gsap';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
}

export function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Compact Navigation Menu setup without any numbers or badges
  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'What We Do' },
    { id: 'products', label: 'Products' },
    { id: 'contact', label: 'Quote' }
  ];

  // GSAP reference hooks for sliding background pill transition
  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  // Custom SVG and GSAP reference hooks for real liquid distortion effects
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);

  // Monitor screen resize and scroll values to enable responsive collapsing
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    handleScroll();
    handleResize();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Desktop active background slide indicator and liquid distortion animation
  useEffect(() => {
    if (isMobile && isScrolled) return;

    const updatePosition = () => {
      const activeBtn = buttonsRef.current[currentPage];
      const container = containerRef.current;
      
      if (activeBtn && container && indicatorRef.current) {
        const parentRect = container.getBoundingClientRect();
        const btnRect = activeBtn.getBoundingClientRect();
        const leftOffset = btnRect.left - parentRect.left;
        const btnWidth = btnRect.width;
        
        // Smooth transition to active button using premium GSAP
        gsap.to(indicatorRef.current, {
          x: leftOffset,
          width: btnWidth,
          duration: 0.4,
          ease: 'power3.out'
        });

        // Trigger organic fluid ripple distortion on navigation change
        if (displacementRef.current && turbulenceRef.current) {
          gsap.killTweensOf(displacementRef.current);
          gsap.killTweensOf(turbulenceRef.current);

          gsap.fromTo(displacementRef.current,
            { attr: { scale: 12 } },
            { attr: { scale: 0 }, duration: 0.95, ease: 'power2.out' }
          );

          gsap.fromTo(turbulenceRef.current,
            { attr: { baseFrequency: '0.09 0.05' } },
            { attr: { baseFrequency: '0.03 0.07' }, duration: 0.95, ease: 'sine.out' }
          );
        }
      }
    };

    updatePosition();
    const timer = setTimeout(updatePosition, 50);

    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('resize', updatePosition);
      clearTimeout(timer);
    };
  }, [currentPage, isMobile, isScrolled]);

  // Trigger organic fluid ripple distortion on scroll state changes on mobile/desktop
  useEffect(() => {
    if (displacementRef.current && turbulenceRef.current) {
      gsap.killTweensOf(displacementRef.current);
      gsap.killTweensOf(turbulenceRef.current);

      gsap.fromTo(displacementRef.current,
        { attr: { scale: 16 } },
        { attr: { scale: 0 }, duration: 0.85, ease: 'power2.out' }
      );

      gsap.fromTo(turbulenceRef.current,
        { attr: { baseFrequency: '0.14 0.09' } },
        { attr: { baseFrequency: '0.04 0.08' }, duration: 0.85, ease: 'sine.out' }
      );
    }
  }, [isScrolled]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-3 sm:py-5 px-2 xs:px-4 sm:px-6 lg:px-8 flex justify-center w-full pointer-events-none transition-all duration-300">
      
      {/* Floating Logo Brand Badge on Left */}
      <div 
        onClick={() => {
          setCurrentPage('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 pointer-events-auto hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-neutral-200/85 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] active:scale-95 cursor-pointer select-none group"
      >
        <img 
          src="/logo.png" 
          alt="RK Petroleum Logo" 
          className="w-6 h-6 object-contain rounded-full border border-neutral-100 bg-neutral-950 p-0.5" 
        />
        <span className="font-heading font-black text-xs tracking-tight text-neutral-900 pr-1">
          R K PETROLEUM <span className="text-emerald-600 font-extrabold">FZC</span>
        </span>
      </div>

      {/* Centered floating navigation container that morphs smoothly into a singular circular Home button */}
      <div 
        ref={containerRef} 
        style={{ filter: 'url(#liquid-nav-filter)' }}
        className={`relative bg-white/95 backdrop-blur-md rounded-full border border-neutral-200/85 shadow-[0_12px_32px_rgba(0,0,0,0.1)] flex items-center justify-center pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isMobile && isScrolled 
            ? 'w-12 h-12 p-0 rounded-full select-none overflow-hidden' 
            : 'w-auto max-w-full px-1.5 sm:px-2 py-1.5 sm:py-2 rounded-full overflow-x-auto no-scrollbar scroll-smooth mx-auto'
        }`}
      >
        {/* Dynamic Sliding Indicator Pill (hidden or shrunk when morphed into home circle) */}
        <div
          ref={indicatorRef}
          className={`absolute bg-[#b2f2bb] rounded-full z-0 h-[calc(100%-12px)] sm:h-[calc(100%-16px)] transition-opacity duration-300 ${
            isMobile && isScrolled ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            top: '6px',
            left: 0,
            width: 0,
          }}
        />

        {/* Home option visible ONLY on mobile scrolled, centered perfectly */}
        <button
          onClick={() => {
            setCurrentPage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`absolute inset-0 w-full h-full rounded-full flex items-center justify-center text-neutral-800 hover:text-black hover:bg-neutral-50 active:scale-95 transition-all duration-500 cursor-pointer z-20 ${
            isMobile && isScrolled
              ? 'opacity-100 scale-100 pointer-events-auto'
              : 'opacity-0 scale-50 pointer-events-none translate-y-1'
          }`}
          title="Go Home"
        >
          <Home className="w-5 h-5" />
        </button>

        {/* Regular list items that fade/scale out when morphed into home circle */}
        <div className={`flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isMobile && isScrolled
            ? 'opacity-0 scale-50 pointer-events-none w-0 h-0 overflow-hidden'
            : 'opacity-100 scale-100 w-auto h-auto'
        }`}>
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  buttonsRef.current[item.id] = el;
                }}
                onClick={() => {
                  setCurrentPage(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative z-10 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-[10px] xs:text-[11px] sm:text-[13px] font-semibold tracking-wide transition-colors duration-300 flex items-center gap-1 sm:gap-1.5 outline-none focus:outline-none select-none shrink-0 cursor-pointer ${
                   isActive 
                    ? 'text-black font-extrabold font-black' 
                    : 'text-neutral-600 hover:text-black font-medium'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hidden SVG for displacement liquid distortion filter */}
      <svg className="absolute w-0 h-0" width="0" height="0">
        <defs>
          <filter id="liquid-nav-filter">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.04 0.08"
              numOctaves="1"
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </header>
  );
}
