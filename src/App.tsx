import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Homepage } from './components/Homepage';
import { BusinessUnitsPage } from './components/BusinessUnitsPage';
import { PersonalCarePage } from './components/PersonalCarePage';
import { AdditivesPage } from './components/AdditivesPage';
import { ContactPage } from './components/ContactPage';
import { AboutPage } from './components/AboutPage';
import { OEMPage } from './components/OEMPage';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // Set favicon dynamically
    const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement || document.createElement('link');
    link.type = 'image/png';
    link.rel = 'icon';
    link.href = '/favicon.png';
    document.getElementsByTagName('head')[0].appendChild(link);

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
            <Route path="/additives" element={<AdditivesPage />} />
            <Route path="/oem" element={<OEMPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
