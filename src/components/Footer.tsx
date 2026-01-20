import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import logo from '/src/assets/logo.png';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <img src={logo} alt="Chemizol" className="h-10 mb-4" />
            <p className="text-sm text-gray-400 mb-6">
              Leading B2B chemical solutions provider specializing in distribution, technical support, and industry expertise.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a href="mailto:cs@chemizol.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={16} />
                cs@chemizol.com
              </a>
              <a href="tel:+6512345678" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={16} />
                +65 1234 5678
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>470 North Bridge Road #05-12,<br />Bugis Cube, 188735<br />Singapore</span>
              </div>
            </div>
          </div>

          {/* Business Units */}
          <div>
            <h3 className="text-white mb-4">Business Units</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/additives" className="hover:text-white transition-colors">
                  Additives
                </Link>
              </li>
              <li>
                <Link to="/personal-care" className="hover:text-white transition-colors">
                  Personal Care
                </Link>
              </li>
              <li>
                <Link to="/business-units" className="hover:text-white transition-colors">
                  Coating
                </Link>
              </li>
              <li>
                <Link to="/business-units" className="hover:text-white transition-colors">
                  Water Treatment
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white mb-4">Products</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/additives" className="hover:text-white transition-colors">
                  Engine
                </Link>
              </li>
              <li>
                <Link to="/additives" className="hover:text-white transition-colors">
                  Industrial
                </Link>
              </li>
              <li>
                <Link to="/additives" className="hover:text-white transition-colors">
                  Metalworking Fluids
                </Link>
              </li>
              <li>
                <Link to="/personal-care" className="hover:text-white transition-colors">
                  Skin Care
                </Link>
              </li>
              <li>
                <Link to="/personal-care" className="hover:text-white transition-colors">
                  Hair Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/oem" className="hover:text-white transition-colors">
                  OEM Services
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; 2026 Chemizol. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
