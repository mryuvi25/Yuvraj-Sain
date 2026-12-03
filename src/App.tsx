import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { WhyVisitSection } from './components/WhyVisitSection';
import { BusinessInfoSection } from './components/BusinessInfoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#071426]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ServicesSection />
        <WhyVisitSection />
        <BusinessInfoSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
