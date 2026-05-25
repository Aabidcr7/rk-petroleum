import React from 'react';
import { Droplets, Globe, ChevronRight, HelpCircle, FileText, CheckCircle } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#060a0d] text-white border-t border-neutral-900 pt-16 pb-8 text-xs relative overflow-hidden">
      
      {/* Subtle glowing anchor logo background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#39ff14]/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-neutral-900">
          
          {/* Col 1 Brand and summary info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3 select-none">
              <img 
                src="/logo.png" 
                alt="RK Petroleum Logo" 
                className="w-12 h-12 object-contain rounded-xl bg-neutral-900 p-1.5 border border-neutral-800 shadow-[0_4px_12px_rgba(0,0,0,0.5)] shrink-0" 
              />
              <div>
                <span className="font-heading font-extrabold text-xl tracking-tight block">R K PETROLEUM <span className="text-[#39ff14]">FZC</span></span>
                <p className="text-[8px] font-mono tracking-widest text-neutral-400 uppercase mt-0.5 animate-pulse">Energy Trading & Marine Logistics</p>
              </div>
            </div>

            <p className="text-white leading-relaxed max-w-sm text-[11.5px]">
              Incorporated inside Sharjah Hamriyah Free Zone Phase II, UAE. Sourcing, blending, and distributing certified liquid fuels, solvent lubricating bases, mineral fluids, and heavy bituminous road binders worldwide.
            </p>

            <div className="text-[10px] text-white space-y-1">
              <p>Registered Entity Symbol: <strong className="text-white">R K PETROLEUM FZC</strong></p>
              <p>Sharjah Economic License: <strong className="text-white">1920-SHJ-FZC</strong></p>
              <p>Registered VAT TRN: <strong className="text-white">100348202900003</strong></p>
            </div>
          </div>

          {/* Col 2 Quick link nodes */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-heading font-semibold text-xs tracking-wider text-neutral-300 uppercase block border-b border-neutral-900 pb-2">Downstream Divisions</h4>
            <div className="grid grid-cols-1 gap-2.5">
              {[
                { label: 'Petroleum Fuels & Gasoil', page: 'products' },
                { label: 'Specialty Storage & Tolling contracts', page: 'products' }
              ].map((link, i) => (
                <button
                  key={i}
                  id={`footer-link-division-${i}`}
                  onClick={() => setCurrentPage(link.page as PageId)}
                  className="text-left text-white hover:text-[#39ff14] transition-colors focus:outline-none flex items-center space-x-1"
                >
                  <ChevronRight className="h-3 w-3 text-[#39ff14]" />
                  <span>{link.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Col 3 Contacts and physical locations */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-heading font-semibold text-xs tracking-wider text-neutral-300 uppercase block border-b border-neutral-900 pb-2">Trading Desk Contacts</h4>
            
            <div className="space-y-3.5 text-white text-[11px] leading-relaxed">
              <div>
                <span className="font-semibold block text-neutral-300 uppercase text-[9px] tracking-wide">Tender Desks (RFQ)</span>
                <p className="mt-0.5 font-mono text-white select-all">trade@rkpetroleum.com</p>
              </div>

              <div>
                <span className="font-semibold block text-neutral-300 uppercase text-[9px] tracking-wide">Operations Desk</span>
                <p className="mt-0.5 font-mono text-white tracking-wide">+971 6 526 8200</p>
                <p className="font-mono text-white tracking-wide">+971 4 286 4500 (Dubai Area)</p>
              </div>

              <div>
                <span className="font-semibold block text-neutral-200 uppercase text-[9px] tracking-wide">SHARJAH OFFICE (FZC HQ)</span>
                <p className="mt-1 text-white">
                  Phase II, Port of Hamriyah Free Zone,<br />
                  Sharjah, United Arab Emirates
                </p>
                <span className="text-[10px] font-mono text-neutral-400 block mt-0.5">Berth 12 & Clean Terminal Line</span>
              </div>
            </div>
          </div>

          {/* Col 4 Certifications validations */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-heading font-semibold text-xs tracking-wider text-neutral-300 uppercase block border-b border-neutral-900 pb-2">Accreditations</h4>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-white text-[11px]">
                <CheckCircle className="h-4 w-4 text-[#39ff14] shrink-0" />
                <span>ASTM Inspection</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-[11px]">
                <CheckCircle className="h-4 w-4 text-[#39ff14] shrink-0" />
                <span>SGS QA Certified</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-[11px]">
                <CheckCircle className="h-4 w-4 text-[#39ff14] shrink-0" />
                <span>Intertek Audited</span>
              </div>
              <div className="flex items-center space-x-2 text-white text-[11px]">
                <CheckCircle className="h-4 w-4 text-[#39ff14] shrink-0" />
                <span>Clean Trade Enforced</span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal and Disclaimer Notice */}
        <div className="pt-8 pb-4 text-[10px] text-white space-y-4 leading-relaxed">
          <div className="flex items-start space-x-2 bg-neutral-950/40 p-4 rounded-xl border border-neutral-900 text-white">
            <HelpCircle className="h-4 w-4 text-neutral-400 shrink-0 mt-0.5" />
            <p className="font-sans">
              <strong>Technical Disclaimer & Safety Notice:</strong> Product specifications published within our electronic sheets represent typical values compiled from standard regional laboratory analysis checks under ASTM, IP, and ISO procedures. Actual loading parameters may vary slightly based on final refinery batch runs. Nothing herein constitutes a firm offer of finance, sale, or binding shipping chartering slots. All business queries are subject to direct trade desk screening, sanction check compliance, and credit rating approvals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left pt-2 font-mono text-white">
            <p>© {currentYear} R K PETROLEUM FZC (Register ID: 1920-SHJ-FZC). All rights reserved.</p>
            <div className="flex space-x-4">
              <button 
                id="footer-term-link"
                onClick={() => setCurrentPage('about')}
                className="hover:text-[#39ff14] transition-colors"
              >
                Terms of Carriage
              </button>
              <span>•</span>
              <button 
                id="footer-privacy-link"
                onClick={() => setCurrentPage('about')}
                className="hover:text-[#39ff14] transition-colors"
              >
                Port Safety Policies
              </button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
