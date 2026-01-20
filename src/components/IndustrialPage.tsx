import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight, Factory, Cog, Zap, Settings, Shield, Droplet } from 'lucide-react';
import { motion } from 'motion/react';

export function IndustrialPage() {
  const industrialProducts = [
    {
      icon: Settings,
      title: 'Hydraulic A/W Additives',
      color: 'from-indigo-500 to-blue-500',
      description: 'Our hydraulic A/W additives – ENDURA series are designed to extend the life of critical hydraulic systems by providing excellent anti-wear protection and extreme pressure (EP) performance, along with rust protection and thermal and oxidative stability.',
      features: [
        'Excellent anti-wear protection',
        'Extreme pressure (EP) performance',
        'Superior rust protection',
        'Thermal stability at high temperatures',
        'Oxidative stability',
        'Meets all major hydraulic specifications',
        'Protection against friction and wear',
        'Corrosion resistance',
        'Demulsibility properties',
      ],
    },
    {
      icon: Factory,
      title: 'R&O, Turbine Oil Additives',
      color: 'from-teal-500 to-green-500',
      description: 'These multifunctional hydraulic and turbine oil additive packages contain metal passivators for compound stability and longer fluid life. They provide excellent oxidative stability and outstanding rust and corrosion protection.',
      features: [
        'Metal passivators for compound stability',
        'Extended fluid life',
        'Excellent oxidative stability',
        'Outstanding rust protection',
        'Superior corrosion protection',
        'Formulated for wet conditions',
        'High temperature operation',
        'High pressure resistance',
        'Oxidative degradation resistance',
      ],
    },
  ];

  return (
    <div>
      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors flex items-center gap-1">
              <Home size={16} />
              Home
            </Link>
            <ChevronRight size={16} />
            <Link to="/additives" className="hover:text-blue-600 transition-colors">
              Additives
            </Link>
            <ChevronRight size={16} />
            <span className="text-gray-900 font-medium">Industrial</span>
          </div>
        </div>
      </section>

      {/* Hero Banner with Animation */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-gray-900 to-teal-900 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <h1 className="text-5xl md:text-6xl text-white bg-gradient-to-r from-indigo-600 to-teal-600 px-10 py-5 inline-block shadow-2xl">
              INDUSTRIAL
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Chemizol delivers comprehensive industrial lubricant additive solutions engineered to maximize equipment reliability, extend fluid service life, and enhance operational efficiency across demanding industrial applications. Our advanced formulations meet critical performance requirements for hydraulic systems, turbines, and industrial machinery.
            </p>
          </motion.div>

          {/* Product Cards */}
          <div className="space-y-12">
            {industrialProducts.map((product, index) => {
              const Icon = product.icon;
              return (
                <motion.div
                  key={product.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  <div className={`h-2 bg-gradient-to-r ${product.color}`}></div>
                  <div className="p-8 md:p-10">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="text-white" size={32} />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-3xl md:text-4xl text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                          {product.title}
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                          {product.description}
                        </p>
                        
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                          <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
                            <Shield className="text-indigo-600" size={20} />
                            Key Features & Benefits
                          </h3>
                          <div className="grid md:grid-cols-2 gap-3">
                            {product.features.map((feature, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2"></div>
                                <span className="text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6">
                          <p className="text-gray-600 italic">
                            Discover more products in our{' '}
                            <a href="#" className="text-indigo-600 hover:text-indigo-700 underline font-medium">
                              Lubricant Solution Catalogue
                            </a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12 text-center bg-indigo-50 p-8 rounded-xl border border-indigo-100"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Please{' '}
              <Link to="/contact" className="text-indigo-600 hover:text-indigo-700 underline font-medium">
                contact
              </Link>{' '}
              to Chemizol representative for datasheets and other specification information
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-indigo-900 via-indigo-800 to-teal-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Ready to Enhance Your Industrial Operations?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-indigo-100 mb-10 leading-relaxed"
          >
            Contact our technical team to discover how our industrial additives can maximize equipment life and operational efficiency.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-lg hover:bg-indigo-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 text-lg font-medium"
            >
              Contact Us Today
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
