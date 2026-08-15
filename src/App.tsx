import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { RiskManagement, Monitoring } from './sections/RiskMonitoring';
import { Markets } from './sections/Markets';
import { AISection } from './sections/AISection';
import { OpenSource } from './sections/OpenSource';
import { FinalCTA, Disclaimer, Footer } from './sections/Closing';

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <RiskManagement />
        <Monitoring />
        <Markets />
        <AISection />
        <OpenSource />
        <FinalCTA />
        <Disclaimer />
      </main>
      <Footer />
    </>
  );
}
