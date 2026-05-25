import React, { useEffect, useRef } from 'react';
import { Target, ShieldCheck, Flame, Globe, Layers, Database, ArrowRight } from 'lucide-react';
import { PageId } from '../types';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WhatWeDoProps {
  setCurrentPage: (page: PageId) => void;
}

export function WhatWeDo({ setCurrentPage }: WhatWeDoProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const pillars = [
    {
      id: 'refining',
      title: 'Refining',
      short: 'Advanced modular extraction & chemical processing.',
      desc: 'Our state-of-the-art refining programs extract and blend critical distillates. We process high-yield hydrocarbon cuts to produce Euro V compliant diesel, solvent paraffinic base oils SN 150/500, and specialty bituminous aggregate binders under strict laboratory control.',
      metrics: ['Euro V Distillate Standards', 'Group I SN 150/SN 500 Capacity', 'Zero deviation assay benchmarks'],
      icon: Flame,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    },
    {
      id: 'trading',
      title: 'Trading',
      short: 'Dynamic marine brokerage & inter-continental shipping.',
      desc: 'Through optimized bulk freight chartering and spot cargo hedging, we supply heavy residual fuels, marine diesel, straight-run paraffinic naphtha, and bitumen. Capitalizing on deep liquidity, we coordinate multi-modal voyages across the Indian Subcontinent, East Africa, and East Asia.',
      metrics: ['Licensed maritime bunkering desk', 'Arbitrage pricing optimization', 'Vessel lot brokerage (MR & Handysize)'],
      icon: Globe,
      color: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      id: 'storage',
      title: 'Storage',
      short: 'Integrated bonded tank farms & bulk logistics.',
      desc: 'Leveraging secure capacities across Hamriyah, Jebel Ali, and Fujairah terminals, we safe-keep physical commodities with automated custody transfers. Our locations feature internal floating roofs, dedicated clean product pipelines, and 24/7 customs bonded privileges.',
      metrics: ['Combined UAE terminal slots', 'Automated inline blending lines', 'Streamlined customs clearance'],
      icon: Database,
      color: 'bg-amber-50 text-amber-600 border-amber-100',
    },
    {
      id: 'tolling',
      title: 'Tolling Contract',
      short: 'Secured custom processing partnerships.',
      desc: 'We structure flexible tolling agreements to process external raw crudes or intermediate petrochemical feedstocks into refined petroleum parcels. This grants our partners access to robust process lines with guaranteed chemical grade recoveries and physical yield assurances.',
      metrics: ['Guaranteed product yield formulas', 'Joint-audit laboratory checkups', 'Structured commercial tolling pools'],
      icon: Layers,
      color: 'bg-purple-50 text-purple-600 border-purple-100',
    }
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Independent ScrollTrigger for ALL element arrays on the What We Do page using gaussian blur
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

      // Header entrance with gaussian blur
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.heading-badge', { opacity: 0, y: -15, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6 })
        .fromTo('.heading-title', { opacity: 0, y: 25, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8 }, '-=0.4')
        .fromTo('.heading-desc', { opacity: 0, y: 15, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7 }, '-=0.55');

      // Staggered trigger animation on scroll for pillars with gaussian blur
      gsap.fromTo('.pillar-card', 
        { opacity: 0, y: 35, filter: 'blur(12px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          stagger: 0.15,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pillars-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // Staggered trigger for metric items with gaussian blur
      gsap.fromTo('.metric-item',
        { opacity: 0, scale: 0.95, filter: 'blur(6px)' },
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          stagger: 0.08,
          duration: 0.6,
          scrollTrigger: {
            trigger: '.pillars-grid',
            start: 'top 75%'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden bg-white pt-28 md:pt-36 pb-20 text-neutral-900">
      
      {/* Background Image: fully visible as requested */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img 
          src="https://i.postimg.cc/gJjqkcSV/Chat-GPT-Image-May-25-2026-05-34-11-PM.png"
          alt="What We Do Operations Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-100"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Simple elegant header without background contrast box */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="heading-badge text-white bg-black/40 backdrop-blur-sm border border-white/25 px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wider uppercase inline-block mb-4">
            Downstream Capabilities
          </span>
          <h1 className="heading-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display mb-4">
            What We Do
          </h1>
          <p className="heading-desc text-white text-sm sm:text-base leading-relaxed font-semibold">
            R K Petroleum FZC provides high-precision refining, global energy trading, bonded storage coordinates, and bespoke tolling contracts across international maritime corridors.
          </p>
        </div>

        {/* Dynamic 2x2 Bento columns styling represent refining, trading, storage, tolling */}
        <div className="pillars-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {pillars.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div 
                key={pillar.id}
                className="pillar-card bg-white/95 backdrop-blur-md border border-neutral-200/60 rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Decorative icon box */}
                  <div className={`p-4 rounded-xl border inline-flex ${pillar.color} mb-6`}>
                    <IconComponent className="h-6 w-6 stroke-[2]" />
                  </div>

                  {/* Title and descriptions */}
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-neutral-900 tracking-tight mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-mono text-neutral-450 uppercase tracking-wider mb-4">
                    {pillar.short}
                  </p>
                  <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {pillar.desc}
                  </p>
                </div>

                {/* Specific features metrics lists */}
                <div className="border-t border-neutral-100 pt-5 space-y-3">
                  <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider block">Operational Highlights</span>
                  <div className="grid grid-cols-1 gap-2.5">
                    {pillar.metrics.map((metric, i) => (
                      <div key={i} className="metric-item flex items-center text-neutral-700 text-xs text-left space-x-2">
                        <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{metric}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Quick quotation routing CTA */}
                  <div className="pt-4 flex justify-end">
                    <button
                      id={`what-wedo-${pillar.id}-cta`}
                      onClick={() => {
                        setCurrentPage('contact');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-xs font-semibold text-[#1b8a05] hover:text-black transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Inquire regarding {pillar.title}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
