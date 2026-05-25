import React, { useEffect, useRef } from 'react';
import { Target, Eye, Award, ShieldCheck, MapPin, Building2, Anchor, ChevronRight } from 'lucide-react';
import { PageId } from '../types';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GetInTouchButton } from './GetInTouchButton';

gsap.registerPlugin(ScrollTrigger);

interface AboutUsSectionProps {
  setCurrentPage: (page: PageId) => void;
}

export function AboutUsSection({ setCurrentPage }: AboutUsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const pillars = [
    {
      title: 'Our Mission',
      desc: 'To deliver flawless bunkering, petroleum fuels, and chemical trading services through hyper-controlled supply networks, maintaining perfect cargo specification assays and timely marine discharge.',
      icon: Target,
      color: 'from-[#39ff14]/15 to-[#39ff14]/5'
    },
    {
      title: 'Our Vision',
      desc: 'To establish R K Petroleum FZC as the Arabian Gulf\'s most highly integrated logistics and trading partner, bridging global trade flows with high-vis compliance, smart pricing, and sustainable freight execution.',
      icon: Eye,
      color: 'from-[#adff2f]/15 to-[#adff2f]/5'
    },
    {
      title: 'Quality Mandate',
      desc: 'Every loading is accompanied by comprehensive laboratory analysis certificates issued by independent inspectors (SGS, Intertek, Saybolt). We strictly hold zero-deviation product parameters.',
      icon: Award,
      color: 'from-[#39ff14]/15 to-[#39ff14]/5'
    }
  ];

  const highlights = [
    { label: 'Licensed Bonded Operations', value: 'Complete regulatory authorization in UAE Free Zones' },
    { label: 'Independent Cargo Assays', value: 'Tested via strict ASTM, IP, and ISO methodologies' },
    { label: 'Multimodal Routing', value: 'Direct integration of marine tankers, containerized ISO-tanks, and road fleets' },
    { label: 'Flexible Spot Terms', value: 'Structured FOB, CIF/CFR, and bonded Ex-Works transactional support' }
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Apply independent ScrollTrigger for ALL other texts on the about page for a highly professional blur effect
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

      // 1. Narrative reveal on scroll with gaussion blur
      gsap.fromTo('.narrative-reveal-text', 
        { opacity: 0, y: 30, filter: 'blur(12px)' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)',
          duration: 0.9,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.narrative-section',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Card right slide-in on scroll with gaussian blur
      gsap.fromTo('.narrative-card-reveal', 
        { opacity: 0, x: 40, scale: 0.98, filter: 'blur(12px)' },
        { 
          opacity: 1, 
          x: 0, 
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'back.out(1.1)',
          scrollTrigger: {
            trigger: '.narrative-section',
            start: 'top 80%'
          }
        }
      );

      // 3. Focus pillars stagger on scroll with gaussian blur
      gsap.fromTo('.pillar-card-reveal', 
        { opacity: 0, y: 45, scale: 0.96, filter: 'blur(12px)' },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.pillars-section',
            start: 'top 85%'
          }
        }
      );

      // 4. Strategic map corridor elements reveal with gaussian blur
      gsap.fromTo('.map-text-reveal', 
        { opacity: 0, y: 30, filter: 'blur(12px)' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)',
          duration: 0.9,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.map-section',
            start: 'top 85%'
          }
        }
      );

      gsap.fromTo('.map-graphic-reveal', 
        { opacity: 0, scale: 0.95, y: 30, filter: 'blur(12px)' },
        { 
          opacity: 1, 
          scale: 1, 
          y: 0,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.map-section',
            start: 'top 80%'
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-white text-neutral-900">
      
      {/* Corporate Narrative & Details Grid with Custom Background Image */}
      <div className="relative overflow-hidden min-h-[600px] pt-28 md:pt-36 pb-16 sm:pb-24 border-b border-neutral-100">
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img 
            src="https://flow-content.google/image/4f122547-1ba6-4ba3-aa48-6db24f7e0197?Expires=1779729678&KeyName=labs-flow-prod-cdn-key&Signature=O5eftCPV7C2mVBUdX5UPrTSSrC4"
            alt="R K Petroleum FZC Operations Facility Background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-100"
          />
        </div>

        <div className="narrative-section relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* Column Left: Narrative */}
            <div className="lg:col-span-12 xl:col-span-7 bg-white/95 backdrop-blur-md border border-neutral-200/50 p-6 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="narrative-reveal-text text-[#1b8a05] font-mono text-xs font-bold tracking-widest uppercase block mb-1">
                  Corporate Narrative
                </span>
                <h2 className="narrative-reveal-text text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display text-neutral-950 tracking-tight">
                  About R K Petroleum FZC
                </h2>
                <p className="narrative-reveal-text text-neutral-800 leading-relaxed text-sm sm:text-base font-medium mt-4">
                  R K Petroleum FZC is a petroleum trading company based in Hamriyah Free Zone, Sharjah, focused on supplying quality energy products to industrial and commercial clients.
                </p>
                <p className="narrative-reveal-text text-neutral-600 leading-relaxed text-sm sm:text-base mt-3">
                  We work with a commitment to reliability, responsive service, and efficient operations. Our goal is to build long-term business relationships by delivering trusted petroleum solutions tailored to industry needs.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {highlights.map((item, index) => (
                  <div key={index} className="narrative-reveal-text p-4 rounded-xl bg-neutral-50/90 border border-neutral-200/60 shadow-sm flex flex-col justify-between">
                    <span className="font-heading font-semibold text-xs tracking-wide uppercase text-neutral-900">{item.label}</span>
                    <p className="text-[11px] sm:text-xs text-neutral-500 mt-1 leading-normal">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column Right: Elegant Card Layout with Neon Trim */}
            <div className="lg:col-span-12 xl:col-span-5 flex">
              <div className="narrative-card-reveal bg-[#0f171e]/98 backdrop-blur-md text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative border border-neutral-800 w-full flex flex-col justify-between">
                <div>
                  <div className="absolute top-0 right-0 bg-[#39ff14] text-black px-3 py-1 font-mono text-[9px] font-bold rounded-bl-lg tracking-wider uppercase">
                    FZC PEDIGREE
                  </div>
                  
                  <div className="inline-flex p-3 bg-neutral-900 rounded-xl text-[#39ff14] mb-4">
                    <ShieldCheck className="h-6 w-6 stroke-[2]" />
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-neutral-100 uppercase tracking-tight">Compliance & Global Quality Standards</h3>
                  
                  <p className="text-neutral-400 text-xs leading-relaxed mt-3">
                    As a global trading partner, R K Petroleum FZC operates under strict trade finance transparency and compliance layouts. We maintain active compliance pipelines with major UAE financial institutions and international trading desks, allowing seamless transaction handling.
                  </p>

                  <div className="border-t border-neutral-800 pt-4 mt-4 space-y-3">
                    <div className="flex items-start space-x-3 text-xs">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#39ff14] mt-2 shrink-0"></div>
                      <span className="text-neutral-300">ISO 9001:2015 Compliant Quality Assurance Policies</span>
                    </div>
                    <div className="flex items-start space-x-3 text-xs">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#39ff14] mt-2 shrink-0"></div>
                      <span className="text-neutral-300">Sanction-screened clean supply pathways</span>
                    </div>
                    <div className="flex items-start space-x-3 text-xs">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#39ff14] mt-2 shrink-0"></div>
                      <span className="text-neutral-300">Double-barrier insurance for marine shipping liabilities</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 w-full flex justify-center">
                  <GetInTouchButton
                    id="about-cta-get-quotes"
                    className="w-full text-center"
                    text="Get in touch"
                    onClick={() => {
                      setCurrentPage('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Focus Pillars (Mission, Vision, Excellence) */}
      <div className="pillars-section bg-white border-y border-neutral-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p, idx) => (
              <div 
                key={idx}
                id={`about-pillar-${idx}`}
                className="pillar-card-reveal bg-white rounded-xl p-6 shadow-sm border border-neutral-100 hover:shadow-md transition-shadow flex flex-col items-start gap-4"
              >
                <div className="bg-[#0a0e12] text-[#39ff14] p-3 rounded-xl shadow-inner">
                  <p.icon className="h-6 w-6 stroke-[2]" />
                </div>
                <h3 className="font-display font-bold text-lg text-neutral-900 tracking-tight uppercase">{p.title}</h3>
                <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Location Map Interactive Map Marker Section */}
      <div className="map-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-[#0a0e12] text-white rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden relative border border-neutral-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,#39ff14,transparent_25%)] opacity-30"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <span className="map-text-reveal text-[#39ff14] font-mono text-xs font-bold tracking-widest uppercase">STRATEGIC ARABIAN GULF ANCHOR</span>
              <h2 className="map-text-reveal text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-white">
                Capitalizing on the world\'s premium trading crossroads.
              </h2>
              <p className="map-text-reveal text-neutral-400 text-sm sm:text-base leading-relaxed">
                Operating inside clean free trade economic zones offers critical strategic privileges. Tax exemption, custom bonded warehouses, and streamlined port logistics allow R K Petroleum FZC to execute swift inter-continental product movements on an ultra-competitive cost basis.
              </p>
              
              <div className="space-y-4">
                <div className="map-text-reveal flex items-center space-x-3 bg-neutral-900/50 p-3 rounded-lg border border-neutral-800">
                  <MapPin className="h-5 w-5 text-[#39ff14] shrink-0" />
                  <div>
                    <span className="font-heading font-semibold text-xs text-neutral-200 block uppercase">Hamriyah Free Zone, Sharjah, UAE</span>
                    <span className="text-[10px] text-neutral-500 font-mono">Operations desk, pipeline blending rigs & clean terminal access.</span>
                  </div>
                </div>
                <div className="map-text-reveal flex items-center space-x-3 bg-neutral-900/50 p-3 rounded-lg border border-neutral-800">
                  <MapPin className="h-5 w-5 text-[#39ff14] shrink-0" />
                  <div>
                    <span className="font-heading font-semibold text-xs text-neutral-200 block uppercase">Jebel Ali Port (JAFZA), Dubai, UAE</span>
                    <span className="text-[10px] text-neutral-500 font-mono">Aromatic chemicals handling, ISO Container logistics & global liner hubs.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated UAE Network Map Container */}
            <div className="map-graphic-reveal bg-neutral-950 rounded-2xl border border-neutral-800 p-6 flex flex-col justify-between h-80 font-mono text-[9px] text-neutral-400 relative">
              <div className="absolute top-4 right-4 text-[#39ff14] font-bold text-[8px] tracking-wider animate-pulse flex items-center space-x-1">
                <div className="h-2 w-2 rounded-full bg-[#39ff14] animate-ping" />
                <span>ACTIVE PIPELINE ARCS</span>
              </div>
              
              <div>
                <span className="text-neutral-500 text-[8px] block uppercase">Downstream Supply Corridors</span>
                <span className="text-white text-xs font-bold block mt-1">MIDDLE EAST & GULF OF OMAN STATIONS</span>
              </div>

              {/* Graphical nodes plotting */}
              <div className="flex-grow flex items-center justify-center relative bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] my-4 rounded-lg border border-neutral-900 overflow-hidden">
                {/* Node Hamriyah */}
                <div className="absolute top-[35%] left-[65%] text-right">
                  <div className="flex items-center space-x-1.5 justify-end">
                    <span className="text-[8px] text-white font-bold bg-[#0d141c]/80 px-1 py-0.5 rounded border border-neutral-800">Hamriyah Hub (FZC HQ)</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#39ff14] inline-block shadow-[0_0_8px_#39ff14]"></span>
                  </div>
                </div>
                {/* Node Jebel Ali */}
                <div className="absolute top-[60%] left-[30%]">
                  <div className="flex items-center space-x-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#39ff14] inline-block shadow-[0_0_8px_#39ff14]"></span>
                    <span className="text-[8px] text-white font-bold bg-[#0d141c]/80 px-1 py-0.5 rounded border border-neutral-800">Jebel Ali terminal</span>
                  </div>
                </div>
                {/* Node Fujairah */}
                <div className="absolute top-[45%] left-[80%]">
                  <div className="flex items-center space-x-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#adff2f] inline-block shadow-[0_0_8px_#adff2f]"></span>
                    <span className="text-[8px] text-white font-bold bg-[#0d141c]/80 px-1 py-0.5 rounded border border-neutral-800">Fujairah Bunkering</span>
                  </div>
                </div>

                <svg className="absolute inset-0 h-full w-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  {/* Jebel ali to Hamriyah line */}
                  <path d="M 120 180 Q 180 140 240 105" fill="transparent" stroke="#39ff14" strokeWidth="1.5" strokeDasharray="4 3" />
                  {/* Hamriyah to Fujairah line */}
                  <path d="M 240 105 Q 275 110 300 135" fill="transparent" stroke="#39ff14" strokeWidth="1.5" strokeDasharray="4 3" />
                </svg>
              </div>

              <div className="flex justify-between text-[8px] text-neutral-500 pt-2 border-t border-neutral-900">
                <span>R K PETROLEUM OPERATIONS DECK v1.2</span>
                <span className="text-[#39ff14]">ONLINE & SECURE</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
    </div>
  );
}
