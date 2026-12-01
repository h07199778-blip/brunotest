import { LanguageProvider } from '@/i18n/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Credibility } from '@/components/Credibility';
import { VehicleShowcase } from '@/components/VehicleShowcase';
import { ExportProcess } from '@/components/ExportProcess';
import { PartsShowcase } from '@/components/PartsShowcase';
import { ContactForm } from '@/components/ContactForm';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-black">
        <Navbar />
        <main>
          <Hero />
          <Credibility />
          <VehicleShowcase />
          <div id="exportacao" className="scroll-mt-20">
            <ExportProcess />
          </div>
          <PartsShowcase />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
