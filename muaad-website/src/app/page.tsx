import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import ScrollProgress from '@/components/layout/ScrollProgress';
import LoadingScreen from '@/components/layout/LoadingScreen';
import HeroSection from '@/components/sections/HeroSection';

const GatewaySection = dynamic(() => import('@/components/sections/GatewaySection'));
const PartnersSection = dynamic(() => import('@/components/sections/PartnersSection'));
const AboutSection = dynamic(() => import('@/components/sections/AboutSection'));
const HowItWorksSection = dynamic(() => import('@/components/sections/HowItWorksSection'));
const PortfolioShowcase = dynamic(() => import('@/components/sections/PortfolioShowcase'));
const InvestmentSection = dynamic(() => import('@/components/sections/InvestmentSection'));
const FAQSection = dynamic(() => import('@/components/sections/FAQSection'));
const ContactSection = dynamic(() => import('@/components/sections/ContactSection'));
const Footer = dynamic(() => import('@/components/layout/Footer'));
const SectionDots = dynamic(() => import('@/components/layout/SectionDots'));

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <div className="snap-section bg-bg-primary">
          <HeroSection />
        </div>
        <div className="snap-section bg-bg-secondary flex flex-col justify-center">
          <GatewaySection />
        </div>
        <div className="snap-section bg-bg-primary flex flex-col justify-center">
          <PartnersSection />
        </div>
        <div className="snap-section bg-bg-secondary flex flex-col justify-center">
          <AboutSection />
        </div>
        <div className="snap-section bg-bg-primary">
          <HowItWorksSection />
        </div>
        <div className="snap-section bg-bg-primary flex flex-col justify-center">
          <PortfolioShowcase />
        </div>
        <div className="snap-section bg-bg-secondary">
          <InvestmentSection />
        </div>
        <div className="snap-section bg-bg-primary flex flex-col justify-center">
          <FAQSection />
        </div>
        <div className="snap-section bg-bg-secondary flex flex-col">
          <div className="flex-1 flex flex-col justify-center">
            <ContactSection />
          </div>
          <Footer />
        </div>
      </main>
      <SectionDots />
    </>
  );
}
