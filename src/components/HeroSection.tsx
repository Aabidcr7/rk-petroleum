import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShieldCheck, Globe, Building2, Terminal, Droplet, Zap, Award, Compass, PhoneCall } from 'lucide-react';
import { PageId } from '../types';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GetInTouchButton } from './GetInTouchButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  setCurrentPage: (page: PageId) => void;
}

export function HeroSection({ setCurrentPage }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Create master timeline for hero content on start, implementing the requested fade/blur
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo('.animated-backdrop', 
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.6 }
      );

      // Hero Elements slide-in with beautiful GSAP text blur transitions
      tl.fromTo('.animated-heading', 
        { opacity: 0, y: 30, filter: 'blur(12px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 },
        '<=0.1'
      );

      tl.fromTo('.animated-description', 
        { opacity: 0, y: 20, filter: 'blur(8px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8 },
        '-=0.5'
      );

      tl.fromTo('.animated-cta-row', 
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4'
      );

      // Apply independent ScrollTrigger for ALL other texts on the homepage for a highly professional blur effect
      const blurElements = gsap.utils.toArray('.gsap-blur-in');
      blurElements.forEach((elem: any) => {
        gsap.fromTo(elem, 
          { filter: 'blur(12px)', opacity: 0, y: 25 },
          {
            filter: 'blur(0px)',
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: elem,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });

      // Counting animations for the exact 3 stats columns requested (Years of Experience, Products Range, Trusted by Clients)
      const animateCounter = (id: string, start: number, end: number, suffix: string) => {
        const targetElement = document.getElementById(id);
        if (!targetElement) return;

        const obj = { val: start };
        gsap.to(obj, {
          val: end,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: targetElement,
            start: 'top 92%',
            toggleActions: 'play none none none'
          },
          onUpdate: () => {
            targetElement.innerText = Math.floor(obj.val) + suffix;
          }
        });
      };

      // Exact targets matching redesigned user requirements (2+ years of experience, 170+ clients)
      animateCounter('stat-years-val', 0, 2, '+');
      animateCounter('stat-products-val', 0, 30, '+');
      animateCounter('stat-clients-val', 0, 170, '+');

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-white text-neutral-900 overflow-hidden">
      
      {/* Immersive Cinematic Background Container for "Powering industries through reliable fuel supply" */}
      <div className="relative bg-neutral-950 overflow-hidden py-24 sm:py-32 md:py-40">
        
        {/* Animated backdrop with the custom background image of oil tanker vessel requested by user (100% crisp visibility) */}
        <div className="animated-backdrop absolute inset-0 z-0 opacity-100">
          <img 
            src="https://flow-content.google/image/7f94da14-cbc3-45fa-8b4a-876069620929?Expires=1779727512&KeyName=labs-flow-prod-cdn-key&Signature=Mn1hqatsrWZeGwMTS0pKIEtzZsM"
            alt="Oil Tanker Vessel Aerial View"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-100 scale-100"
          />
        </div>

        {/* Content Centered Container for Premium Visual Appeal */}
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 z-20">
          <h1 className="animated-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] [text-shadow:_0_4px_24px_rgba(0,0,0,0.95)]">
            Powering Industries <br />
            Through <span className="text-[#39ff14] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">Reliable Fuel Supply</span>
          </h1>
          
          <p className="animated-description text-neutral-100 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto opacity-100 font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] [text-shadow:_0_2px_12px_rgba(0,0,0,0.95)] bg-neutral-950/30 backdrop-blur-[2px] rounded-2xl p-4 sm:p-5">
            R K Petroleum FZC supplies quality petroleum products for industrial and commercial operations across regional and global markets with a focus on reliability, consistency, and long-term partnerships.
          </p>

          <div className="animated-cta-row flex flex-wrap items-center justify-center gap-4 pt-4">
            <GetInTouchButton 
              id="hero-cta-inquire"
              text="Get In Touch"
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="shadow-xl font-bold bg-[#39ff14] text-neutral-950 border border-[#39ff14] hover:bg-white hover:border-white !py-3 px-8 text-xs transition-all duration-300 animate-pulse"
            />
            
            <button
              id="hero-cta-explore-products"
              onClick={() => {
                setCurrentPage('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-3 border border-white/80 hover:border-white hover:bg-white/20 text-white font-semibold rounded-full tracking-wider uppercase text-xs transition-all duration-300 shadow-md flex items-center space-x-2 cursor-pointer select-none bg-neutral-950/45 backdrop-blur-[2px]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        
        {/* TRUST / 3 STATS SECTION WITH IMMERSIVE OCEAN BACKDROP & GORGEOUS GLASSMORPHISM */}
        <div className="relative mt-20 sm:mt-24 rounded-[36px] sm:rounded-[48px] overflow-hidden border border-neutral-200/40 shadow-2xl">
          {/* Rich maritime ocean wave backdrop matching the second attachment image & the energy/logistics theme */}
          <div className="absolute inset-0 z-0 select-none pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=1600"
              alt="Deep ocean waves and sea foam"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Soft cyan-teal-navy overlay to produce high contrast and allow white text to glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/75 via-slate-900/85 to-neutral-950/95 mix-blend-multiply" />
            <div className="absolute inset-0 bg-[#0a2e38]/10 mix-blend-color-dodge" />
          </div>

          {/* Premium Glassmorphic container with generous blur, custom highlights and border */}
          <div className="relative z-10 bg-white/10 backdrop-blur-2xl px-6 py-12 sm:px-12 sm:py-16 md:py-20 border border-white/20 rounded-[35px] sm:rounded-[47px] shadow-[inset_0_1.5px_3px_rgba(255,255,255,0.35)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              
              {/* Stat Item 1: Years of Experience */}
              <div className="pl-6 py-2 relative flex flex-col justify-between border-l-2 border-[#39ff14]/40">
                <div className="flex items-center gap-2.5 mb-3">
                  {/* Glowing, beating neon green status light inspired by high-tech dashboard systems */}
                  <div className="w-2.5 h-2.5 rounded-full bg-[#39ff14] shadow-[0_0_14px_rgba(57,255,20,1)] animate-ping absolute" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,1)] relative z-10" />
                  <span className="text-[#39ff14] font-black text-xs tracking-widest uppercase font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                    Years of Experience
                  </span>
                </div>
                <div 
                  id="stat-years-val" 
                  className="text-6xl sm:text-7xl font-black text-white tracking-tight leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)] [text-shadow:_0_4px_16px_rgba(0,0,0,0.6)]"
                >
                  0+
                </div>
              </div>

              {/* Stat Item 2: Products Range */}
              <div className="pl-6 py-2 relative flex flex-col justify-between border-l-2 border-[#39ff14]/40 md:border-l-2 md:border-white/15">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#39ff14] shadow-[0_0_14px_rgba(57,255,20,1)] animate-ping absolute" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,1)] relative z-10" />
                  <span className="text-[#39ff14] font-black text-xs tracking-widest uppercase font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                    Products Range
                  </span>
                </div>
                <div 
                  id="stat-products-val" 
                  className="text-6xl sm:text-7xl font-black text-white tracking-tight leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)] [text-shadow:_0_4px_16px_rgba(0,0,0,0.6)]"
                >
                  0+
                </div>
              </div>

              {/* Stat Item 3: Trusted by Clients */}
              <div className="pl-6 py-2 relative flex flex-col justify-between border-l-2 border-[#39ff14]/40 md:border-l-2 md:border-white/15">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#39ff14] shadow-[0_0_14px_rgba(57,255,20,1)] animate-ping absolute" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,1)] relative z-10" />
                  <span className="text-[#39ff14] font-black text-xs tracking-widest uppercase font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                    Trusted by Clients
                  </span>
                </div>
                <div 
                  id="stat-clients-val" 
                  className="text-6xl sm:text-7xl font-black text-white tracking-tight leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)] [text-shadow:_0_4px_16px_rgba(0,0,0,0.6)]"
                >
                  0+
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* ABOUT SECTION */}
      <div className="bg-white border-y border-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-8 space-y-6">
              <span className="gsap-blur-in text-emerald-600 font-bold font-mono text-xs tracking-widest uppercase block mb-2">
                CORPORATE CAPABILITY PROFILE
              </span>
              <h2 className="gsap-blur-in text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight font-heading">
                About R K Petroleum FZC
              </h2>
              
              <div className="space-y-5 text-neutral-600 text-sm sm:text-base leading-relaxed">
                <p className="gsap-blur-in font-medium text-neutral-850">
                  R K Petroleum FZC is a petroleum trading company based in Hamriyah Free Zone, Sharjah, focused on supplying quality energy products to industrial and commercial clients.
                </p>
                <p className="gsap-blur-in">
                  We work with a commitment to reliability, responsive service, and efficient operations. Our goal is to build long-term business relationships by delivering trusted petroleum solutions tailored to industry needs.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-4 gsap-blur-in">
                <button
                  onClick={() => {
                    setCurrentPage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 bg-[#0a0e12] hover:bg-neutral-800 text-[#39ff14] text-xs font-semibold tracking-wider uppercase rounded-lg transition-colors cursor-pointer"
                >
                  View Full Profile & Compliance
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-neutral-50 border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-4 gsap-blur-in">
              <span className="text-[#10b981] font-semibold text-[10px] tracking-widest uppercase block">
                Quick Facts
              </span>
              <div className="space-y-3.5 divide-y divide-neutral-100 text-xs">
                <div className="pt-2">
                  <span className="text-neutral-500 block uppercase text-[10px]">Operations Seat</span>
                  <strong className="text-neutral-900 block mt-0.5 font-semibold">HFZA, Sharjah, UAE</strong>
                </div>
                <div className="pt-3">
                  <span className="text-neutral-500 block uppercase text-[10px]">Custom Bonded access</span>
                  <strong className="text-neutral-900 block mt-0.5 font-semibold">Hamriyah, Jebel Ali, Fujairah</strong>
                </div>
                <div className="pt-3">
                  <span className="text-neutral-500 block uppercase text-[10px]">Third-party Audit Labs</span>
                  <strong className="text-neutral-900 block mt-0.5 font-semibold">SGS, Intertek, Saybolt</strong>
                </div>
                <div className="pt-3">
                  <span className="text-neutral-500 block uppercase text-[10px]">Tax status</span>
                  <strong className="text-neutral-900 block mt-0.5 font-semibold">Free Zone Customs Bonded</strong>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* GORGEOUS BENTO GRID VALUE PROPOSITIONS (REPLACING SECTIONS 5 AND 6) */}
      {/* Inspired precisely by the 4th attachment image, presenting company values in a stunning modern bento configuration */}
      <div className="bg-white py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="gsap-blur-in text-emerald-600 font-extrabold text-[#1b8a05] font-mono text-xs tracking-widest uppercase">
              CORPORATE INSIGHTS BENTO
            </span>
            <h2 className="gsap-blur-in text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight font-heading">
              Sustaining Industry & Global Logistics
            </h2>
            <p className="gsap-blur-in text-neutral-600 text-sm leading-relaxed">
              Our business operations layout is designed after premium high-density grid frameworks, reflecting R K Petroleum's modern logistics capacity and operational excellence.
            </p>
          </div>

          {/* 12-Column Responsive Bento Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* CARD 1: TALL LEFT COLUMN FOOTPRINT (Megaphone / Community Voice counterpart) */}
            {/* Spans 4 columns on desktop, spans 2 rows */}
            <div className="gsap-blur-in md:col-span-4 md:row-span-2 bg-white rounded-[32px] p-8 border border-neutral-200/80 shadow-sm flex flex-col justify-between overflow-hidden relative group hover:shadow-md transition-all duration-300">
              {/* Visual illustration slot - Map or Aerial Ocean shipping */}
              <div className="relative h-48 w-full overflow-hidden rounded-[20px] mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=600" 
                  alt="Marine Tanker Dispatch Routes" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-neutral-900/10" />
              </div>
              
              <div className="space-y-3">
                <div className="inline-block bg-[#e8fbe8] text-emerald-700 font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  Global Footprint
                </div>
                <h3 className="text-xl font-bold text-neutral-900 tracking-tight uppercase font-sans">
                  Global Fuel Carriage
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Connecting regional refineries and international markets - our cargo infrastructure is built for scale, delivering efficiency and consistency across global trade routes.
                </p>
              </div>
            </div>

            {/* CARD 2: WIDE UPPER RIGHT SECTOR SUPPLY (Cups / Fuel Your Hustle counterpart) */}
            {/* Spans 8 columns on desktop */}
            <div className="gsap-blur-in md:col-span-8 bg-white rounded-[32px] p-8 border border-neutral-200/80 shadow-sm flex flex-col md:flex-row gap-6 justify-between items-center overflow-hidden relative group hover:shadow-md transition-all duration-300">
              <div className="space-y-3 md:max-w-md">
                <div className="inline-block bg-neutral-950 text-[#39ff14] font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  Supply Integrity
                </div>
                <h3 className="text-xl font-bold text-neutral-900 tracking-tight uppercase font-sans">
                  Powering Critical Industries
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Sustaining manufacturing centers, heavy machinery, power generation, and commercial transport - engineered for those who keep the world's gears motioning.
                </p>
              </div>
              
              {/* Visual refinery image representation */}
              <div className="relative h-40 w-full md:w-56 overflow-hidden rounded-[20px] shrink-0">
                <img 
                  src="https://i.postimg.cc/gJjqkcSV/Chat-GPT-Image-May-25-2026-05-34-11-PM.png"
                  alt="Oil Refining Facility" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-neutral-900/15" />
              </div>
            </div>

            {/* CARD 3: SPLIT SMALL COLUMN LEFT SPEC (Headphones / Sound of the Streets counterpart) */}
            {/* Spans 4 columns on desktop */}
            <div className="gsap-blur-in md:col-span-4 bg-white rounded-[32px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm flex flex-col justify-between overflow-hidden relative group hover:shadow-md transition-all duration-300">
              <div className="space-y-3">
                <div className="inline-block bg-emerald-50 text-[#1b8a05] font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  Product Code
                </div>
                <h3 className="text-lg font-bold text-neutral-900 tracking-tight uppercase leading-none">
                  Custom Assets
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Certified down to 10 ppm sulfur, conforming with precise ASTM specs.
                </p>
              </div>
              <div className="mt-4 border-t border-neutral-100 pt-3 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                <span>Clean Diesel</span>
                <Zap className="h-4 w-4 text-emerald-600" />
              </div>
            </div>

            {/* CARD 4: SPLIT SMALL COLUMN RIGHT HUBS (Briefcase / Work Meets Street counterpart) */}
            {/* Spans 4 columns on desktop */}
            <div className="gsap-blur-in md:col-span-4 bg-white rounded-[32px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm flex flex-col justify-between overflow-hidden relative group hover:shadow-md transition-all duration-300">
              <div className="space-y-3">
                <div className="inline-block bg-neutral-100 text-neutral-700 font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  Strategic Seat
                </div>
                <h3 className="text-lg font-bold text-neutral-900 tracking-tight uppercase leading-none">
                  Storage Hubs
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Direct bonded terminal access at Hamriyah, Jebel Ali, and Fujairah.
                </p>
              </div>
              <div className="mt-4 border-t border-neutral-100 pt-3 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                <span>HFZA Sharjah Base</span>
                <Globe className="h-4 w-4 text-emerald-600" />
              </div>
            </div>

            {/* CARD 5: LONG BOTTOM LEFT PREMIUM INSPECTION (Shoes / Step Up Your Game counterpart) */}
            {/* Spans 8 columns on desktop */}
            <div className="gsap-blur-in md:col-span-8 bg-white rounded-[32px] p-8 border border-neutral-200/80 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6 overflow-hidden relative group hover:shadow-md transition-all duration-300">
              <div className="space-y-3 md:max-w-md">
                <div className="inline-block bg-[#e8fbe8] text-emerald-700 font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  Quality Verified
                </div>
                <h3 className="text-xl font-bold text-neutral-900 tracking-tight uppercase font-sans">
                  Precision Fuel Dispensing
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Delivering bulk cargo, oil tanker fractions, and customized product packaging under strict third-party SGS quality assay certifications.
                </p>
              </div>
              
              {/* Visual lab checking depiction */}
              <div className="relative h-32 w-full md:w-52 overflow-hidden rounded-[20px] shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=650" 
                  alt="Laboratory Assays Checked" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-neutral-900/15" />
              </div>
            </div>

            {/* CARD 6: BOTTOM RIGHT CALLS (Backpack / Ready for Anywhere counterpart) */}
            {/* Spans 4 columns on desktop */}
            <div className="gsap-blur-in md:col-span-4 bg-black rounded-[32px] p-8 text-white flex flex-col justify-between overflow-hidden relative group hover:shadow-[0_8px_32px_rgba(57,255,20,0.12)] transition-all duration-300">
              <div className="space-y-3">
                <div className="inline-block bg-[#39ff14] text-black font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                  Consultation
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight uppercase leading-none">
                  Spot Dispatch
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed">
                  Our trading desks wait to customize logistics formulas for your ports.
                </p>
              </div>
              
              <button
                onClick={() => {
                  setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-2.5 bg-[#39ff14] hover:bg-white text-black font-bold text-[10px] tracking-wider uppercase rounded-full transition-all duration-300 mt-4 flex items-center justify-center space-x-1"
              >
                <span>Consult Desk</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* CTA SECTION */}
      <div className="bg-[#0a0e12] text-white py-20 relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35 animate-[pulse_6s_infinite]"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <span className="gsap-blur-in text-[#39ff14]/85 font-bold font-mono text-[10px] tracking-widest uppercase bg-neutral-900 border border-neutral-800 px-3.5 py-1 rounded-full">
            ESTABLISH BUSINESS CONNECTIONS
          </span>
          
          <h2 className="gsap-blur-in text-3xl sm:text-4xl font-extrabold tracking-tight font-heading text-neutral-50 md:leading-tight">
            Let’s Build Strong Business Partnerships
          </h2>
          
          <p className="gsap-blur-in text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Connect with our team to discuss petroleum product requirements, supply inquiries, and business opportunities.
          </p>

          <div className="gsap-blur-in flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button
              id="cta-contact-us"
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-6 py-3 bg-[#39ff14] hover:bg-white text-black font-semibold text-xs tracking-wider uppercase rounded-full transition-all duration-300 shadow-lg cursor-pointer select-none border border-[#39ff14] hover:border-white"
            >
              Contact Us
            </button>
            
            <a
              id="cta-whatsapp-inquiry"
              href="https://wa.me/97165268200"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs tracking-wider uppercase rounded-full transition-all duration-300 border border-neutral-750 hover:border-neutral-500 shadow-md flex items-center justify-center space-x-2 cursor-pointer select-none"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#39ff14]" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
