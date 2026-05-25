import React, { useRef, useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { gsap } from 'gsap';

interface GetInTouchButtonProps {
  id?: string;
  onClick: () => void;
  className?: string;
  text?: string;
}

export function GetInTouchButton({ id, onClick, className = '', text = 'Get in touch' }: GetInTouchButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const iconWrapperRef = useRef<HTMLDivElement>(null);
  const paperPlaneRef = useRef<HTMLDivElement>(null);
  const [btnText, setBtnText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);

  // GSAP Hover animations
  const handleMouseEnter = () => {
    if (isAnimating || !iconWrapperRef.current) return;
    gsap.killTweensOf(iconWrapperRef.current);
    gsap.to(iconWrapperRef.current, {
      y: -2,
      scale: 1.1,
      rotate: 8,
      duration: 0.3,
      ease: 'back.out(1.7)'
    });
  };

  const handleMouseLeave = () => {
    if (isAnimating || !iconWrapperRef.current) return;
    gsap.killTweensOf(iconWrapperRef.current);
    gsap.to(iconWrapperRef.current, {
      y: 0,
      scale: 1,
      rotate: 0,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  // GSAP Click animation representing a mail being sent
  const handleSelect = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAnimating) return;
    setIsAnimating(true);
    setBtnText('Sending...');

    const btn = buttonRef.current;
    const mailIcon = iconWrapperRef.current;
    const plane = paperPlaneRef.current;

    if (!btn || !plane) {
      // Fallback
      onClick();
      setIsAnimating(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setBtnText('Sent!');
        // Small delay then trigger real navigation callback
        setTimeout(() => {
          onClick();
          // Reset states after callback triggered
          setTimeout(() => {
            setBtnText(text);
            setIsAnimating(false);
            if (mailIcon) gsap.set(mailIcon, { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 });
            if (plane) gsap.set(plane, { opacity: 0, x: 0, y: 0, scale: 0.8 });
          }, 600);
        }, 300);
      }
    });

    // Fade out original mail icon and shrink it
    if (mailIcon) {
      tl.to(mailIcon, {
        opacity: 0,
        scale: 0.5,
        y: 10,
        duration: 0.2,
        ease: 'power2.in'
      });
    }

    // Prepare paper plane fly off sequence
    tl.fromTo(plane, 
      { opacity: 0, scale: 0.5, x: -10, y: 15 },
      { opacity: 1, scale: 1, x: 0, y: 0, duration: 0.25, ease: 'back.out(1.5)' },
      '-=0.1'
    );

    // Make paper plane swoosh away to the top right and turn a bit
    tl.to(plane, {
      x: 120,
      y: -60,
      scale: 1.2,
      rotate: 20,
      opacity: 0.2,
      duration: 0.45,
      ease: 'power2.in'
    });

    tl.to(plane, {
      opacity: 0,
      scale: 0.4,
      x: 180,
      y: -90,
      duration: 0.2,
      ease: 'power1.out'
    });

    // Subtle button expansion pulse
    tl.to(btn, {
      scale: 0.96,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    }, 0);
  };

  return (
    <button
      id={id}
      ref={buttonRef}
      onClick={handleSelect}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      disabled={isAnimating}
      className={`relative overflow-hidden cursor-pointer select-none transition-all duration-300 flex items-center justify-center space-x-2 px-5 py-2.5 rounded-full text-xs font-normal tracking-wider uppercase border border-neutral-300 hover:border-black text-neutral-800 hover:text-black bg-white shadow-sm outline-none focus:outline-none ${className}`}
    >
      {/* Absolute overlay container for the paper plane flying asset */}
      <div 
        ref={paperPlaneRef}
        className="absolute pointer-events-none opacity-0 flex items-center justify-center text-emerald-500"
        style={{ left: '16px' }}
      >
        <Send className="h-4 w-4 transform rotate-[-45deg]" />
      </div>

      {/* Standard wobbling mail icon */}
      <div ref={iconWrapperRef} className="flex items-center justify-center text-[#10b981]">
        <Mail className="h-4 w-4" />
      </div>

      <span className="font-heading tracking-wider font-normal">{btnText}</span>
    </button>
  );
}
