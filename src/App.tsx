import React, { useState } from 'react';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustStats } from './components/TrustStats';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { FitnessCalculator } from './components/FitnessCalculator';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState('Membership');

  const handleOpenEnquiry = (interest: string = 'Membership') => {
    setSelectedInterest(interest);
    setEnquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Short Initial Opening Animation */}
      <IntroLoader onComplete={() => setIntroFinished(true)} />

      {/* Primary Sticky Header */}
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      {/* Main Content */}
      <main>
        {/* Fullscreen Hero Section */}
        <HeroSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Verified Trust Stats */}
        <TrustStats />

        {/* About Section - Editorial Split */}
        <AboutSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Training Programs */}
        <ProgramsSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Facilities & Gallery */}
        <FacilitiesSection onOpenEnquiry={handleOpenEnquiry} />

        {/* Calorie & Protein Target Calculator */}
        <FitnessCalculator onOpenEnquiry={handleOpenEnquiry} />

        {/* 4.8 Rating & Verified Google Reviews */}
        <ReviewsSection />

        {/* Address, Hours, Map, Call CTA, FAQ */}
        <ContactSection onOpenEnquiry={handleOpenEnquiry} />
      </main>

      {/* Footer */}
      <Footer onOpenEnquiry={handleOpenEnquiry} />

      {/* Floating Fixed WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Join The Gym / Direct WhatsApp Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        defaultInterest={selectedInterest}
      />
    </div>
  );
}
