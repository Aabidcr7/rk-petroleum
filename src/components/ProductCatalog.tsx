import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProductCatalogProps {
  onSelectProductForQuote: (category: string, productName: string) => void;
}

export function ProductCatalog({ onSelectProductForQuote }: ProductCatalogProps) {
  const [activeProductIdx, setActiveProductIdx] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  const homepageProducts = [
    {
      name: 'Diesel',
      desc: 'Reliable diesel solutions for industrial operations, transportation, and commercial applications.',
      tags: ['Industrial', 'Transportation'],
      image: 'https://i.postimg.cc/jqpf743w/Chat-GPT-Image-May-25-2026-05-52-16-PM.png'
    },
    {
      name: 'Gas Oil',
      desc: 'High-quality gas oil products designed for efficient energy performance and operational consistency.',
      tags: ['Efficient', 'Energy Performance'],
      image: 'https://i.postimg.cc/9XRT0nby/Chat-GPT-Image-May-25-2026-05-52-07-PM.png'
    },
    {
      name: 'White Spirit',
      desc: 'Industrial-grade white spirit suitable for various manufacturing and commercial applications.',
      tags: ['Manufacturing', 'Solvent'],
      image: 'https://i.postimg.cc/59hzCSKF/Chat-GPT-Image-May-25-2026-05-52-21-PM.png'
    },
    {
      name: 'Naphtha',
      desc: 'Versatile petroleum solutions supporting industrial processing and energy requirements.',
      tags: ['Feedstock', 'Processing'],
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600'
    },
    {
      name: 'Base Oil',
      desc: 'Quality base oil products developed for industrial lubrication and manufacturing sectors.',
      tags: ['Lubrication', 'Manufacturing'],
      image: 'https://i.postimg.cc/zDshgF2y/Chat-GPT-Image-May-25-2026-05-52-27-PM.png'
    },
    {
      name: 'Fuel Oil',
      desc: 'Efficient fuel oil supply solutions designed for industrial and large-scale operational use.',
      tags: ['Bulk Power', 'Heavy Industry'],
      image: 'https://i.postimg.cc/jqpf743w/Chat-GPT-Image-May-25-2026-05-52-16-PM.png'
    }
  ];

  // Scroll Trigger animation on first mount
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Independent scroll blur reveal for elements on this page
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

      // Immediate header animations with gaussian blur
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.catalog-header-badge', { opacity: 0, y: -12, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5 })
        .fromTo('.catalog-header-title', { opacity: 0, y: 22, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7 }, '-=0.35')
        .fromTo('.catalog-header-desc', { opacity: 0, y: 15, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6 }, '-=0.45');

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-white min-h-screen pt-28 md:pt-36 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Brand Header Section with GSAP Gaussian Blur */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="catalog-header-badge text-[#1b8a05] bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wider uppercase inline-block mb-3">
            Premium Refined Products
          </span>
          <h1 className="catalog-header-title text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 tracking-tight font-display mb-4">
            Product Portfolio & Specifications
          </h1>
          <p className="catalog-header-desc text-neutral-550 text-sm sm:text-base leading-relaxed">
            Configure your cargo lot constraints. We distribute and supply a diverse index of ASTM-compliant petroleum fuels, chemical solvents, and custom lubricants.
          </p>
        </div>
        
        {/* TRANSFERRED SECTION 4 CARDS: Interactive Horizontal Accordion Showcase with Premium hover effects */}
        <div className="mb-8 bg-white border border-neutral-200/60 p-6 sm:p-8 rounded-[40px] shadow-sm">

          <div className="hidden lg:flex flex-row h-[420px] gap-3.5 w-full items-stretch my-6">
            {homepageProducts.map((p, index) => {
              const isActive = activeProductIdx === index;
              return (
                <div
                  key={index}
                  onClick={() => setActiveProductIdx(index)}
                  style={{ transition: 'all 0.65s cubic-bezier(0.25, 1, 0.5, 1)' }}
                  className={`relative overflow-hidden cursor-pointer select-none h-full rounded-[32px] ${
                    isActive 
                      ? 'flex-[4.5] shadow-2xl border border-neutral-400 bg-neutral-900' 
                      : 'flex-[0.7] border border-neutral-200 hover:border-[#39ff14]/80 hover:shadow-[0_0_24px_rgba(57,255,20,0.18)] bg-white/70 hover:bg-white hover:scale-[1.03] hover:flex-[1.2]'
                  } transition-all duration-700 ease-out flex flex-col justify-end group`}
                >
                  {/* Background Product Image */}
                  <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
                    <img
                      src={p.image}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                    {/* Consistent gradient protection layer */}
                    <div className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive ? 'opacity-90 bg-gradient-to-t from-neutral-950 via-neutral-950/45 to-neutral-950/10' : 'opacity-35 bg-neutral-950/20'
                    }`} />
                  </div>

                  {/* Active Card Content */}
                  {isActive ? (
                    <div className="relative z-10 p-6 text-left space-y-3 animate-[fadeIn_0.5s_ease-out]">
                      <div className="flex items-center gap-2">
                        <span className="text-[8px] text-emerald-400 font-mono tracking-widest bg-emerald-950 border border-emerald-800/60 px-2 py-0.5 rounded-full uppercase font-bold">
                          Conforms ASTM
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-heading font-extrabold text-xl text-white tracking-tight uppercase">
                          {p.name}
                        </h3>
                        <p className="text-neutral-300 text-xs leading-relaxed max-w-sm">
                          {p.desc}
                        </p>
                      </div>

                      <div className="pt-2 flex items-center justify-between border-t border-white/10">
                        <div className="flex flex-wrap gap-1">
                          {p.tags.map((tg, i) => (
                            <span key={i} className="text-[8px] text-neutral-300 bg-white/10 border border-white/20 rounded-full px-2 py-0.5 uppercase tracking-wider font-semibold">
                              {tg}
                            </span>
                          ))}
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProductForQuote('petroleum', p.name);
                          }}
                          className="text-[10px] bg-[#39ff14] hover:bg-white text-black font-semibold uppercase tracking-wider flex items-center gap-1 px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
                        >
                          <span>Get Quote</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Inactive Collapsed Card Content (Sleek slider indicator) */
                    <div className="relative z-10 w-full flex flex-col items-center justify-end pb-8 h-full">
                      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[270deg] whitespace-nowrap text-white font-extrabold text-xs tracking-widest uppercase opacity-75 group-hover:opacity-100 transition-opacity">
                        {p.name}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Falling layout for mobile/tablet screens in transferred cards */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
            {homepageProducts.map((p, index) => (
              <div
                key={index}
                className="bg-white border border-neutral-200 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="relative h-32 w-full overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-neutral-950/40" />
                </div>

                <div className="p-4">
                  <h3 className="font-heading font-extrabold text-sm text-neutral-900 uppercase">
                    {p.name}
                  </h3>
                  <p className="text-neutral-500 text-[11px] mt-1 leading-relaxed">
                    {p.desc}
                  </p>
                  <button
                    onClick={() => {
                      onSelectProductForQuote('petroleum', p.name);
                    }}
                    className="text-[10px] text-emerald-600 hover:text-black font-semibold uppercase mt-3 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
