import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight, Cog, Gauge, Shield, Zap, Settings, Droplets } from 'lucide-react';
import { motion } from 'motion/react';

export function ComponentPage() {
  const componentProducts = [
    {
      icon: Cog,
      title: 'Gear Oils',
      color: 'from-emerald-500 to-teal-500',
      description: 'Our gear oil additives deliver exceptional protection for automotive and industrial gear systems. These advanced formulations provide superior extreme pressure performance, anti-wear protection, and thermal stability to ensure reliable operation under demanding conditions.',
      features: [
        'Exceptional extreme pressure protection',
        'Superior anti-wear performance',
        'Enhanced thermal stability',
        'Excellent load-carrying capacity',
        'Oxidation resistance',
        'Copper and bronze compatibility',
        'Foam control',
        'Seal compatibility',
        'Extended drain intervals',
      ],
    },
    {
      icon: Settings,
      title: 'Automatic Transmission Fluids (ATF)',
      color: 'from-red-500 to-pink-500',
      description: 'Our ATF additive packages meet the stringent requirements of modern automatic transmissions. They deliver smooth shifting, excellent friction durability, and outstanding thermal and oxidative stability while maintaining compatibility with seals and friction materials.',
      features: [
        'Smooth shifting performance',
        'Friction durability',
        'Thermal stability',
        'Oxidative stability',
        'Seal compatibility',
        'Friction material compatibility',
        'Shear stability',
        'Anti-wear protection',
        'Foam resistance',
      ],
    },
    {
      icon: Droplets,
      title: 'Greases',
      color: 'from-amber-500 to-yellow-500',
      description: 'Our grease additive solutions enhance performance across automotive and industrial applications. These additives improve extreme pressure capabilities, water resistance, and thermal stability while extending equipment service life.',
      features: [
        'Enhanced extreme pressure capabilities',
        'Superior water resistance',
        'Excellent thermal stability',
        'Oxidation resistance',
        'Rust and corrosion protection',
        'Extended service life',
        'Load-carrying capacity',
        'Mechanical stability',
        'Adhesion properties',
      ],
    },
    {
      icon: Gauge,
      title: 'Compressor Oils',
      color: 'from-violet-500 to-purple-500',
      description: 'Our compressor oil additives are engineered to meet the demanding requirements of rotary screw, reciprocating, and centrifugal compressors. They provide excellent oxidation resistance, deposit control, and anti-wear protection for reliable long-term operation.',
      features: [
        'Outstanding oxidation resistance',
        'Excellent deposit control',
        'Superior anti-wear protection',
        'Thermal stability',
        'Water separation properties',
        'Rust and corrosion protection',
        'Foam control',
        'Long service life',
        'Multiple compressor type compatibility',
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
            <span className="text-gray-900 font-medium">Component</span>
          </div>
        </div>
      </section>

      {/* Hero Banner with Animation */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-gray-900 to-violet-900 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-violet-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <h1 className="text-5xl md:text-6xl text-white bg-gradient-to-r from-emerald-600 to-violet-600 px-10 py-5 inline-block shadow-2xl">
              COMPONENT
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
              Chemizol provides specialized component lubricant additives designed to meet the unique performance requirements of automotive and industrial drivetrain systems. Our comprehensive portfolio delivers exceptional protection, reliability, and extended service life across gears, transmissions, greases, and compressor applications.
            </p>
          </motion.div>

          {/* Product Cards */}
          <div className="space-y-12">
            {componentProducts.map((product, index) => {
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
                        <h2 className="text-3xl md:text-4xl text-gray-900 mb-4 group-hover:text-emerald-600 transition-colors">
                          {product.title}
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                          {product.description}
                        </p>
                        
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                          <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
                            <Shield className="text-emerald-600" size={20} />
                            Key Features & Benefits
                          </h3>
                          <div className="grid md:grid-cols-2 gap-3">
                            {product.features.map((feature, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2"></div>
                                <span className="text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6">
                          <p className="text-gray-600 italic">
                            Discover more products in our{' '}
                            <a href="#" className="text-emerald-600 hover:text-emerald-700 underline font-medium">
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
            className="mt-12 text-center bg-emerald-50 p-8 rounded-xl border border-emerald-100"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Please{' '}
              <Link to="/contact" className="text-emerald-600 hover:text-emerald-700 underline font-medium">
                contact
              </Link>{' '}
              to Chemizol representative for datasheets and other specification information
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-emerald-900 via-emerald-800 to-violet-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Ready to Enhance Your Component Lubrication?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-emerald-100 mb-10 leading-relaxed"
          >
            Contact our technical team to discover how our component additives can deliver exceptional protection and extended service life.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-lg hover:bg-emerald-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 text-lg font-medium"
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
