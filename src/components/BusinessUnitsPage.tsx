import { Link } from 'react-router-dom';
import { ArrowRight, Beaker, Droplet, Sparkles, Layers, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BusinessUnitsPage() {
  const units = [
    {
      id: 'additives',
      title: 'Additives',
      icon: <Layers className="w-10 h-10" />,
      description: 'Comprehensive portfolio of functional additives designed to enhance performance across multiple industrial applications.',
      image: 'https://images.unsplash.com/photo-1758685848521-ff7e4d136384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaWNhbCUyMGZvcm11bGF0aW9uJTIwc2NpZW5jZXxlbnwxfHx8fDE3Njg4OTI4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      applications: [
        'Plastics & Polymers',
        'Lubricants & Metalworking',
        'Adhesives & Sealants',
        'Industrial Processing',
      ],
      benefits: [
        'Performance enhancement',
        'Processing efficiency',
        'Product stability',
        'Regulatory compliance',
      ],
    },
    {
      id: 'personal-care',
      title: 'Personal Care',
      icon: <Sparkles className="w-10 h-10" />,
      description: 'Premium cosmetic ingredients and formulation expertise for skincare, haircare, and color cosmetics.',
      image: 'https://images.unsplash.com/photo-1686831758227-1802d0ba5eda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMHNraW5jYXJlJTIwY3JlYW18ZW58MXx8fHwxNzY4ODkyODI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      applications: [
        'Skincare Formulations',
        'Haircare Products',
        'Color Cosmetics',
        'Sun Care & Protection',
      ],
      benefits: [
        'Clean beauty focus',
        'Sensory excellence',
        'Multi-functional ingredients',
        'Technical support',
      ],
      featured: true,
      link: '/personal-care',
    },
    {
      id: 'coating',
      title: 'Coating',
      icon: <Droplet className="w-10 h-10" />,
      description: 'Advanced materials for protective, decorative, and specialty coating applications across industries.',
      image: 'https://images.unsplash.com/photo-1673297821205-e0575bbc2ab7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwY29hdGluZyUyMHBhaW50fGVufDF8fHx8MTc2ODg5MjgyNXww&ixlib=rb-4.1.0&q=80&w=1080',
      applications: [
        'Architectural Coatings',
        'Industrial Coatings',
        'Automotive Refinish',
        'Specialty Applications',
      ],
      benefits: [
        'Durability & protection',
        'Environmental compliance',
        'Application versatility',
        'Color & finish quality',
      ],
    },
    {
      id: 'water-treatment',
      title: 'Water Treatment',
      icon: <Beaker className="w-10 h-10" />,
      description: 'Comprehensive chemical solutions for municipal, industrial, and specialty water treatment systems.',
      image: 'https://images.unsplash.com/photo-1533163238111-4a7ced54f2e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHRyZWF0bWVudCUyMHBsYW50fGVufDF8fHx8MTc2ODc5MDIwOXww&ixlib=rb-4.1.0&q=80&w=1080',
      applications: [
        'Municipal Water Treatment',
        'Industrial Process Water',
        'Wastewater Management',
        'Cooling Tower Treatment',
      ],
      benefits: [
        'System efficiency',
        'Scale & corrosion control',
        'Environmental safety',
        'Cost optimization',
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl mb-6 leading-tight">Business Units</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Specialized chemical solutions across four core business areas, each backed by technical expertise and application support to meet your specific industry needs.
            </p>
          </div>
        </div>
      </section>

      {/* Business Units Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {units.map((unit, index) => (
              <div
                key={unit.id}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-12 lg:gap-16 items-center`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                    <ImageWithFallback
                      src={unit.image}
                      alt={unit.title}
                      className="w-full h-full object-cover"
                    />
                    {unit.featured && (
                      <div className="absolute top-6 right-6 px-5 py-2.5 bg-blue-600 text-white rounded-lg shadow-xl uppercase tracking-wider text-sm">
                        Featured Unit
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2">
                  <div className={`inline-flex items-center justify-center p-4 rounded-xl mb-6 ${
                    unit.featured ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {unit.icon}
                  </div>
                  <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">{unit.title}</h2>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">{unit.description}</p>

                  <div className="grid md:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-4">Applications</h3>
                      <ul className="space-y-3">
                        {unit.applications.map((app, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-700">
                            <CheckCircle2 size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-4">Key Benefits</h3>
                      <ul className="space-y-3">
                        {unit.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-700">
                            <CheckCircle2 size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {unit.link ? (
                    <Link
                      to={unit.link}
                      className={`inline-flex items-center gap-2 px-8 py-4 rounded-lg transition-colors shadow-lg ${
                        unit.featured 
                          ? 'bg-blue-600 text-white hover:bg-blue-700' 
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      }`}
                    >
                      Explore {unit.title}
                      <ArrowRight size={20} />
                    </Link>
                  ) : (
                    <button className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors shadow-lg">
                      Request Information
                      <ArrowRight size={20} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl text-gray-900 mb-6">Need Technical Guidance?</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Our application specialists are ready to help you select the right solutions for your specific requirements.
          </p>
          <button className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-md hover:bg-gray-800 transition-colors">
            Contact Technical Team
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}