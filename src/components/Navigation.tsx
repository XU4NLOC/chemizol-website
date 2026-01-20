import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/logo.png';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  const businessUnitsMenu = [
    { title: 'Additives', link: '/additives' },
    { title: 'Personal Care', link: '/personal-care' },
    { title: 'Coating', link: '/business-units' },
    { title: 'Water treatment', link: '/business-units' },
  ];

  const productsMenu = [
    {
      title: 'Additives',
      items: [
        { name: 'Engine', link: '/additives/engine' },
        { name: 'Industrial', link: '/additives/industrial' },
        { name: 'Metalworking Fluids', link: '/additives/metalworking-fluids' },
        { name: 'Component', link: '/additives/component' },
      ],
      link: '/additives',
    },
    {
      title: 'Personal Care',
      items: [
        { name: 'Skin Care', link: '/personal-care/skin-care' },
        { name: 'Hair Care', link: '/personal-care/hair-care' },
        { name: 'Sun Care', link: '/personal-care/sun-care' },
        { name: 'Oral Care', link: '/personal-care' },
        { name: 'Makeup', link: '/personal-care' },
        { name: 'Deodorant', link: '/personal-care' },
      ],
      link: '/personal-care',
    },
    {
      title: 'Coating',
      items: [
        { name: 'Coating 1', link: '/business-units' },
        { name: 'Coating 2', link: '/business-units' },
        { name: 'Coating 3', link: '/business-units' },
        { name: 'Coating 4', link: '/business-units' },
        { name: 'Coating 5', link: '/business-units' },
        { name: 'Coating 6', link: '/business-units' },
      ],
      link: '/business-units',
    },
    {
      title: 'Water treatment',
      items: [
        { name: 'Menu Item 1', link: '/business-units' },
        { name: 'Menu Item 2', link: '/business-units' },
        { name: 'Menu Item 3', link: '/business-units' },
      ],
      link: '/business-units',
    },
  ];

  const servicesMenu = [
    'Technology',
    'Formulation Consulting',
    'Testing',
    'Training',
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Chemizol" className="h-12" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              to="/about"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              About
            </Link>

            {/* Business Units Dropdown - Simple List */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('business-units')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors py-2">
                Business Units
                <ChevronDown size={16} />
              </button>
              {activeDropdown === 'business-units' && (
                <div className="absolute top-full left-0 pt-0 bg-white border border-gray-200 rounded-lg shadow-xl min-w-[200px]">
                  <ul className="py-2">
                    {businessUnitsMenu.map((unit) => (
                      <li key={unit.title}>
                        <Link
                          to={unit.link}
                          className="block px-6 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                        >
                          {unit.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Products Dropdown - Full Width Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors py-2">
                Products
                <ChevronDown size={16} />
              </button>
              {activeDropdown === 'products' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-0 bg-white border border-gray-200 rounded-lg shadow-xl w-[900px]">
                  <div className="grid grid-cols-4 gap-8 p-8">
                    {productsMenu.map((product) => (
                      <div key={product.title}>
                        <Link
                          to={product.link}
                          className="text-blue-600 hover:text-blue-700 block mb-4 font-medium"
                        >
                          {product.title}
                        </Link>
                        <ul className="space-y-2.5">
                          {product.items.map((item) => (
                            <li key={item.name}>
                              <Link
                                to={item.link}
                                className="text-sm text-gray-600 hover:text-gray-900 transition-colors block"
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition-colors py-2">
                Services
                <ChevronDown size={16} />
              </button>
              {activeDropdown === 'services' && (
                <div className="absolute top-full left-0 pt-0 bg-white border border-gray-200 rounded-lg shadow-xl min-w-[220px]">
                  <ul className="py-2">
                    {servicesMenu.map((service) => (
                      <li key={service}>
                        <a
                          href="#"
                          className="block px-6 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          {service}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <Link
              to="/oem"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              OEM
            </Link>

            <Link
              to="/contact"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-md hover:bg-blue-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <Link
                to="/about"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/business-units"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Business Units
              </Link>
              <Link
                to="/personal-care"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Personal Care
              </Link>
              <Link
                to="/additives"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Additives
              </Link>
              <Link
                to="/oem"
                className="text-gray-700 hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                OEM
              </Link>
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-6 py-2.5 rounded-md hover:bg-blue-700 transition-colors text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
