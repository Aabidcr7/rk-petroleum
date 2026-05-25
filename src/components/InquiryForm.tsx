import React, { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle, FileText, AlertCircle, RefreshCw } from 'lucide-react';
import { QuoteRequest } from '../types';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface InquiryFormProps {
  initialProductCategory?: string;
  initialProductName?: string;
  initialCommentText?: string;
}

export function InquiryForm({ initialProductCategory = 'petroleum', initialProductName = '', initialCommentText = '' }: InquiryFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Form states
  const [formData, setFormData] = useState<QuoteRequest>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    productCategory: initialProductCategory,
    specificProduct: initialProductName,
    quantity: 100,
    incoterm: 'FOB',
    dischargePort: '',
    packagingPreference: 'Bulk Vessel',
    additionalDetails: initialCommentText
  });

  // Sync state if initial properties change (triggered by forward buttons)
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      productCategory: initialProductCategory || prev.productCategory,
      specificProduct: initialProductName || prev.specificProduct,
      additionalDetails: initialCommentText || prev.additionalDetails
    }));
  }, [initialProductCategory, initialProductName, initialCommentText]);

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketResult, setTicketResult] = useState<{ id: string; timestamp: string } | null>(null);

  const handleFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? Number(value) : value
    }));
    
    // Clear matches error
    if (formErrors[name]) {
      setFormErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errors.fullName = 'Procurement Officer name is required';
    if (!formData.companyName.trim()) errors.companyName = 'Registered Corporation name is required';
    if (!formData.email.trim()) {
      errors.email = 'Corporate Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email format is invalid (prefer corporate domain)';
    }
    if (!formData.phone.trim()) errors.phone = 'Direct telephone contact is required';
    if (formData.quantity <= 0) errors.quantity = 'Cargo target ton quantity must be positive';
    
    // If CIF/CFR is chosen, discharge port is strictly required
    if ((formData.incoterm === 'CIF' || formData.incoterm === 'CFR') && !formData.dischargePort.trim()) {
      errors.dischargePort = 'Discharge Port is strictly required for CIF/CFR deliveries';
    }

    return errors;
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // Scroll to first invalid field
      const firstError = Object.keys(errors)[0];
      const element = document.getElementsByName(firstError)[0];
      element?.focus();
      return;
    }

    setIsSubmitting(true);

    // Formulate pre-filled WhatsApp message
    const textMessage = `*R K Petroleum FZC - B2B RFQ*\n\n` +
      `*Procurement Officer:* ${formData.fullName}\n` +
      `*Corporate Firm:* ${formData.companyName}\n` +
      `*Email Address:* ${formData.email}\n` +
      `*Direct Telephone:* ${formData.phone}\n` +
      `*Product Category:* ${formData.productCategory}\n` +
      `*Specific Grade:* ${formData.specificProduct || 'N/A'}\n` +
      `*Volume:* ${formData.quantity.toLocaleString()} MT\n` +
      `*Packaging:* ${formData.packagingPreference}\n` +
      `*Incoterms:* ${formData.incoterm}\n` +
      `*Discharge Port:* ${formData.dischargePort || 'CFR Origin (UAE Berth)'}\n` +
      (formData.additionalDetails ? `*Additional Details:* ${formData.additionalDetails}` : '');

    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/97165268200?text=${encodedText}`;

    // Simulate transfer, then redirect
    setTimeout(() => {
      const randomTicketId = `RK-RFQ-${Math.floor(100000 + Math.random() * 900000)}`;
      const now = new Date();
      setTicketResult({
        id: randomTicketId,
        timestamp: `${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`
      });
      setIsSubmitting(false);

      // Redirect to WhatsApp!
      window.open(whatsappUrl, '_blank');
      window.location.href = whatsappUrl;
    }, 1200);
  };

  const resetInquiryForm = () => {
    setFormData({
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      productCategory: 'petroleum',
      specificProduct: '',
      quantity: 100,
      incoterm: 'FOB',
      dischargePort: '',
      packagingPreference: 'Bulk Vessel',
      additionalDetails: ''
    });
    setTicketResult(null);
    setFormErrors({});
  };

  // GSAP ScrollTrigger blur reveal effects
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // General support for any standard .gsap-blur-in elements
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

      // Layout header sequence animations with gaussian blur
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.form-header-badge', { opacity: 0, y: -15, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6 })
        .fromTo('.form-header-title', { opacity: 0, y: 25, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8 }, '-=0.45')
        .fromTo('.form-header-desc', { opacity: 0, y: 15, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7 }, '-=0.55');

      // Form centered container slide entrance
      gsap.fromTo('.form-right-col', 
        { opacity: 0, y: 35, filter: 'blur(12px)' }, 
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)', 
          duration: 1.0, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.form-right-col',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-white pt-28 md:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page title header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="form-header-badge text-[#39ff14] bg-[#0a0e12] px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase inline-block mb-3 border border-neutral-800">
            RFQ SUBMISSION TERMINAL
          </span>
          <h1 className="form-header-title text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight font-display mb-4">
            B2B Spot Quote Center
          </h1>
          <p className="form-header-desc text-neutral-550 text-sm sm:text-base leading-relaxed font-sans">
            Forward your material requests and layout parameters directly to our official WhatsApp trade desk. We issue official pricing worksheets within 12 business hours.
          </p>
        </div>

        {/* Centered layout for the form */}
        <div className="max-w-3xl mx-auto">
          
          {/* Form wrapper */}
          <div className="form-right-col w-full">
            {ticketResult ? (
              <div className="bg-white rounded-2xl border-2 border-[#39ff14] p-6 sm:p-10 shadow-lg text-center space-y-6 animate-fade-in">
                
                <div className="mx-auto bg-[#39ff14]/10 p-5 rounded-full inline-flex text-[#22c55e]">
                  <CheckCircle className="h-14 w-14 stroke-[2]" />
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-2xl text-neutral-900 uppercase">RFQ Transmitting to WhatsApp</h3>
                  <span className="inline-block mt-2 font-mono text-sm uppercase px-3 py-1 bg-neutral-900 text-[#39ff14] rounded-lg">
                    TICKET: {ticketResult.id}
                  </span>
                  <p className="text-neutral-550 text-xs sm:text-sm mt-4 max-w-sm mx-auto leading-relaxed">
                    Our digital trade desk has formatted your cargo parameters. You are being redirected to our WhatsApp desk. Just click below if direct transition did not trigger:
                  </p>
                </div>


                {/* Summarized confirmation details */}
                <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4 sm:p-6 text-left space-y-3 max-w-lg mx-auto text-xs text-neutral-750">
                  <span className="text-[10px] font-mono text-neutral-450 uppercase tracking-wider block border-b border-neutral-200 pb-1.5">Cargo Parameters Received</span>
                  
                  <div className="grid grid-cols-2 gap-y-2 border-b border-neutral-100 pb-2.5">
                    <div>
                      <span className="text-neutral-505 block">Officer Fullname</span>
                      <strong className="text-neutral-900 font-semibold">{formData.fullName}</strong>
                    </div>
                    <div>
                      <span className="text-neutral-505 block">Corporate Firm</span>
                      <strong className="text-neutral-900 font-semibold">{formData.companyName}</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2 border-b border-neutral-100 pb-2.5">
                    <div>
                      <span className="text-neutral-505 block">Target Commodity</span>
                      <strong className="text-neutral-900 font-semibold uppercase">{formData.specificProduct || formData.productCategory}</strong>
                    </div>
                    <div>
                      <span className="text-neutral-505 block">Quantity Request</span>
                      <strong className="text-neutral-900 font-bold text-sm text-[#22c55e]">{formData.quantity.toLocaleString()} Metric Tons</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2">
                    <div>
                      <span className="text-neutral-505 block">Incoterm Terms</span>
                      <strong className="text-neutral-900 font-semibold">{formData.incoterm}</strong>
                    </div>
                    <div>
                      <span className="text-neutral-505 block">Discharge Seaport</span>
                      <strong className="text-neutral-900 font-semibold">{formData.dischargePort || 'CFR Origin (UAE Berth)'}</strong>
                    </div>
                  </div>
                  
                  {formData.additionalDetails && (
                    <div className="pt-2 border-t border-neutral-200">
                      <span className="text-neutral-505 block">Inquiry Specifications Attachment</span>
                      <p className="text-neutral-600 font-mono text-[10px] bg-neutral-100 p-2 rounded whitespace-pre-wrap mt-1 leading-normal">
                        {formData.additionalDetails}
                      </p>
                    </div>
                  )}

                  <div className="text-[10px] text-neutral-500 font-mono pt-1 text-center">
                    Registered transmission sync: {ticketResult.timestamp}
                  </div>
                </div>

                <div className="flex gap-4 items-center justify-center pt-2">
                  <button
                    id="rfq-reload-form"
                    onClick={resetInquiryForm}
                    className="px-5 py-3 bg-[#0a0e12] hover:bg-neutral-900 text-[#39ff14] font-semibold text-xs tracking-wider uppercase rounded-lg transition-colors border border-neutral-800"
                  >
                    Submit New Material RFP
                  </button>
                </div>

              </div>
            ) : (
              <form 
                id="rfq-spot-offer-form"
                onSubmit={handleInquirySubmit}
                className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8 shadow-sm space-y-6"
              >
                
                {/* Heading info */}
                <div className="border-b border-neutral-100 pb-4">
                  <h3 className="font-display font-extrabold text-lg text-neutral-900 uppercase">OFFICIAL B2B PRICING REQUEST</h3>
                  <p className="text-neutral-500 text-xs mt-1">Please complete registered company parameters. Checked with red stars * are mandatory.</p>
                </div>

                {/* Section 1: Contact officer credentials */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-450 block">Part 1: Requester Registry</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-neutral-700 mb-1">Procurement Officer *</label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="John Smith"
                        value={formData.fullName}
                        onChange={handleFieldChange}
                        className={`w-full bg-neutral-50 border ${formErrors.fullName ? 'border-red-500 focus:border-red-500' : 'border-neutral-200 focus:border-[#39ff14]'} rounded-lg py-2.5 px-3.5 text-xs outline-none transition-colors`}
                      />
                      {formErrors.fullName && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="companyName" className="block text-xs font-medium text-neutral-700 mb-1">Corporate Firm *</label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        placeholder="Orchid Refining Corp (Singapore) Pvt Ltd"
                        value={formData.companyName}
                        onChange={handleFieldChange}
                        className={`w-full bg-neutral-50 border ${formErrors.companyName ? 'border-red-500 focus:border-red-500' : 'border-neutral-200 focus:border-[#39ff14]'} rounded-lg py-2.5 px-3.5 text-xs outline-none transition-colors`}
                      />
                      {formErrors.companyName && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.companyName}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-neutral-700 mb-1">Corporate Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="sourcing@orchidrefining.com"
                        value={formData.email}
                        onChange={handleFieldChange}
                        className={`w-full bg-neutral-50 border ${formErrors.email ? 'border-red-500 focus:border-red-500' : 'border-neutral-200 focus:border-[#39ff14]'} rounded-lg py-2.5 px-3.5 text-xs outline-none transition-colors`}
                      />
                      {formErrors.email && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-neutral-700 mb-1">Direct Telephone Phone *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="text"
                        placeholder="+65 6712 4890"
                        value={formData.phone}
                        onChange={handleFieldChange}
                        className={`w-full bg-neutral-50 border ${formErrors.phone ? 'border-red-500 focus:border-red-500' : 'border-neutral-200 focus:border-[#39ff14]'} rounded-lg py-2.5 px-3.5 text-xs outline-none transition-colors`}
                      />
                      {formErrors.phone && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.phone}</p>}
                    </div>
                  </div>

                </div>

                {/* Section 2: Commodity & Logistics parameters */}
                <div className="space-y-4 pt-2 border-t border-neutral-100">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-455 block">Part 2: Cargo Parameters</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="productCategory" className="block text-xs font-medium text-neutral-700 mb-1">Product Category *</label>
                      <select
                        id="productCategory"
                        name="productCategory"
                        value={formData.productCategory}
                        onChange={handleFieldChange}
                        className="w-full bg-[#fafafa] border border-neutral-200 rounded-lg py-2.5 px-3.5 text-xs outline-none cursor-pointer"
                      >
                        <option value="petroleum">Petroleum Fuels & Gas Oils</option>
                        <option value="base-oils">Base Lubricating Oils</option>
                        <option value="solvents">Chemical Solvents & Aliphatics</option>
                        <option value="bitumen">Bitumen Asphalt Specialty</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="specificProduct" className="block text-xs font-medium text-neutral-700 mb-1">Specific Grade Sourced</label>
                      <input
                        id="specificProduct"
                        name="specificProduct"
                        type="text"
                        placeholder="e.g., Gasoil 10ppm OR SN-500"
                        value={formData.specificProduct}
                        onChange={handleFieldChange}
                        className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#39ff14] rounded-lg py-2.5 px-3.5 text-xs outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quantity" className="block text-xs font-medium text-neutral-700 mb-1">Volume Quantity (Metric Tons) *</label>
                      <input
                        id="quantity"
                        name="quantity"
                        type="number"
                        min="20"
                        step="10"
                        value={formData.quantity}
                        onChange={handleFieldChange}
                        className={`w-full bg-neutral-50 border ${formErrors.quantity ? 'border-red-500 focus:border-red-500' : 'border-neutral-200 focus:border-[#39ff14]'} rounded-lg py-2.5 px-3.5 text-xs outline-none transition-colors font-mono`}
                      />
                      {formErrors.quantity && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.quantity}</p>}
                    </div>

                    <div>
                      <label htmlFor="packagingPreference" className="block text-xs font-medium text-neutral-700 mb-1">Packaging Preference</label>
                      <select
                        id="packagingPreference"
                        name="packagingPreference"
                        value={formData.packagingPreference}
                        onChange={handleFieldChange}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-lg py-2.5 px-3.5 text-xs outline-none cursor-pointer"
                      >
                        <option value="Bulk Vessel">Bulk Marine Tanker Lot</option>
                        <option value="ISO Tank FCL">ISO Tank Container (20-24 MT)</option>
                        <option value="Flexitank">Flexitank (approx 21 MT)</option>
                        <option value="Drums">Steel / Plastic Drums (200L / 155kg)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="incoterm" className="block text-xs font-medium text-neutral-700 mb-1">Incoterms Definition *</label>
                      <select
                        id="incoterm"
                        name="incoterm"
                        value={formData.incoterm}
                        onChange={handleFieldChange}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-lg py-2.5 px-3.5 text-xs outline-none cursor-pointer"
                      >
                        <option value="FOB">FOB Term (Landed port load, UAE Berth)</option>
                        <option value="CIF">CIF Term (Seller covers insurance & freight)</option>
                        <option value="CFR">CFR Term (Seller covers freight, buyer insurance)</option>
                        <option value="Ex-Works">Ex-Works Term (Sourced direct at UAE terminal)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="dischargePort" className="block text-xs font-medium text-neutral-700 mb-1">Discharge Port *</label>
                      <input
                        id="dischargePort"
                        name="dischargePort"
                        type="text"
                        placeholder="e.g., Singapore Outer Anchorages, Mumbai Nhava Sheva"
                        value={formData.dischargePort}
                        onChange={handleFieldChange}
                        className={`w-full bg-neutral-50 border ${formErrors.dischargePort ? 'border-red-500 focus:border-red-500' : 'border-neutral-200 focus:border-[#39ff14]'} rounded-lg py-2.5 px-3.5 text-xs outline-none transition-colors`}
                      />
                      {formErrors.dischargePort && <p className="text-red-500 text-[10px] mt-1 font-mono">{formErrors.dischargePort}</p>}
                    </div>
                  </div>

                </div>

                {/* Part 3: Detailed comments */}
                <div className="space-y-2 pt-2 border-t border-neutral-100">
                  <label htmlFor="additionalDetails" className="block text-xs font-semibold text-neutral-850 uppercase tracking-widest font-mono text-[9px]">Additional Specs & Packaging instructions</label>
                  <textarea
                    id="additionalDetails"
                    name="additionalDetails"
                    rows={4}
                    placeholder="Attach details of required flash points, specific gravity constraints, custom chemical loading steps, or forward calculation receipts..."
                    value={formData.additionalDetails}
                    onChange={handleFieldChange}
                    className="w-full bg-neutral-50 border border-neutral-200 focus:border-[#39ff14] rounded-lg p-3.5 text-xs outline-none transition-colors font-sans"
                  />
                </div>

                {/* Submit trigger button */}
                <button
                  id="rfq-submit-trigger"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#0a0e12] hover:bg-[#39ff14] disabled:bg-neutral-800 text-[#39ff14] hover:text-black disabled:text-neutral-500 font-semibold text-xs tracking-wider uppercase rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 font-heading shadow-md"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin text-[#39ff14]" />
                      <span>Transmitting secure parameters...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Transmit Official Pricing Request</span>
                    </>
                  )}
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
