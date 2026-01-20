import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Homepage } from './components/Homepage';
import { BusinessUnitsPage } from './components/BusinessUnitsPage';
import { PersonalCarePage } from './components/PersonalCarePage';
import { AdditivesPage } from './components/AdditivesPage';
import { EnginePage } from './components/EnginePage';
import { IndustrialPage } from './components/IndustrialPage';
import { MetalworkingFluidsPage } from './components/MetalworkingFluidsPage';
import { ComponentPage } from './components/ComponentPage';
import { SkinCarePage } from './components/SkinCarePage';
import { HairCarePage } from './components/HairCarePage';
import { SunCarePage } from './components/SunCarePage';
import { ContactPage } from './components/ContactPage';
import { AboutPage } from './components/AboutPage';
import { OEMPage } from './components/OEMPage';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // Set page title
    document.title = 'Chemizol - B2B Chemical Solutions Provider';
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/business-units" element={<BusinessUnitsPage />} />
            <Route path="/personal-care" element={<PersonalCarePage />} />
            <Route path="/personal-care/skin-care" element={<SkinCarePage />} />
            <Route path="/personal-care/hair-care" element={<HairCarePage />} />
            <Route path="/personal-care/sun-care" element={<SunCarePage />} />
            <Route path="/additives" element={<AdditivesPage />} />
            <Route path="/additives/engine" element={<EnginePage />} />
            <Route path="/additives/industrial" element={<IndustrialPage />} />
            <Route path="/additives/metalworking-fluids" element={<MetalworkingFluidsPage />} />
            <Route path="/additives/component" element={<ComponentPage />} />
            <Route path="/oem" element={<OEMPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
