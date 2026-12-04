import React from 'react';
import HeroSection from '@/components/portfolio/HeroSection';
import ServicesSection from '@/components/portfolio/ServicesSection';
import AboutSection from '@/components/portfolio/AboutSection';
import PortfolioSection from '@/components/portfolio/PortfolioSection';
import ResultsSection from '@/components/portfolio/ResultsSection';
import WorkProofSection from '@/components/portfolio/WorkProofSection';
import ContactSection from '@/components/portfolio/ContactSection';
import Footer from '@/components/portfolio/Footer';
import WhatsAppButton from '@/components/portfolio/WhatsAppButton';
import AIChatbot from '@/components/portfolio/AIChatbot';

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <HeroSection />
            <ServicesSection />
            <AboutSection />
            <PortfolioSection />
            <ResultsSection />
            <WorkProofSection />
            <ContactSection />
            <Footer />
            {/* Floating Widgets */}
            <WhatsAppButton />
            <AIChatbot />
        </div>
    );
}
