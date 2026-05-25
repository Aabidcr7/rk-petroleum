import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutUsSection } from './components/AboutUsSection';
import { ProductCatalog } from './components/ProductCatalog';
import { WhatWeDo } from './components/WhatWeDo';
import { InquiryForm } from './components/InquiryForm';
import { Footer } from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  
  // States for pre-filling the quote RFQ inquiry form
  const [inquiryProductCat, setInquiryProductCat] = useState<string>('petroleum');
  const [inquiryProductName, setInquiryProductName] = useState<string>('');
  const [inquiryComment, setInquiryComment] = useState<string>('');

  // Handle product selection to prefill and re-route
  const handleProductSelectForQuote = (category: string, name: string) => {
    setInquiryProductCat(category);
    setInquiryProductName(name);
    setInquiryComment(`Inquiry originating from Product Portfolio selection. Target Commodity: ${name}. Please provide FOB & CIF rates for early slots.`);
    
    // Smooth transition to top of page and quoting center
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle logistics calculation results forwarded to quoting center
  const handleEstimateSelectForQuote = (estimateText: string, category: string, quantity: number) => {
    setInquiryProductCat(category);
    setInquiryProductName(`Landed Cargo Freight Sourcing (qty: ${quantity} MT)`);
    setInquiryComment(estimateText);
    
    // Smooth transition to the quote request form
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render correct content body based on page configuration
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <HeroSection setCurrentPage={setCurrentPage} />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <AboutUsSection setCurrentPage={setCurrentPage} />
          </motion.div>
        );
      case 'products':
        return (
          <motion.div
            key="products"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ProductCatalog onSelectProductForQuote={handleProductSelectForQuote} />
          </motion.div>
        );
      case 'services':
        return (
          <motion.div
            key="services"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <WhatWeDo setCurrentPage={setCurrentPage} />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <InquiryForm 
              initialProductCategory={inquiryProductCat}
              initialProductName={inquiryProductName}
              initialCommentText={inquiryComment}
            />
          </motion.div>
        );
      default:
        return <HeroSection setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fafafa] font-sans antialiased text-neutral-900 selection:bg-[#39ff14] selection:text-black">
      
      {/* Corporate Header Navigation */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Page viewport area with smooth animations transition */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {renderPageContent()}
        </AnimatePresence>
      </main>

      {/* Unified Corporate Footer warnings */}
      <Footer setCurrentPage={setCurrentPage} />

    </div>
  );
}
