import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight, Car, Bike, Truck, Cog, Zap, Shield, Droplets } from 'lucide-react';
import { motion } from 'motion/react';

export function EnginePage() {
  const engineProducts = [
    {
      icon: Car,
      title: 'PCMO and HDEO Oil',
      color: 'from-blue-500 to-cyan-500',
      description: 'Our passenger car and heavy-duty diesel engine oil additives deliver performance that meets the demands of the newest vehicles and industry requirements, whether related to fuel economy, emissions, wear protection, preignition events or other emerging demands in the automotive and commercial vehicle markets.',
      features: [
        'Prevents wear and deposit buildup',
        'Improves fuel economy contribution',
        'ENDURA series for Crankcase increases oil resistance to oxidation',
        'High temperature deterioration protection',
        'New booster package for cascadable packages',
        'Excellent dispensary and ashless detergency',
        'Manages soot, sludge and engine contaminants',
        'Improved engine cleanliness and thermal stability',
      ],
    },
    {
      icon: Bike,
      title: 'Two Stroke Motorcycle Oil',
      color: 'from-orange-500 to-red-500',
      description: 'For both air- and water-cooled applications, our stroke engine oil additives deliver outstanding performance. These packages are designed with the precise ash levels for these applications.',
      features: [
        'Air-cooled applications support',
        'Water-cooled applications support',
        'Precise ash levels',
        'Resistance to oxidation at low temperatures',
        'Mid-temperature protection',
        'High-temperature deterioration resistance',
      ],
    },
    {
      icon: Truck,
      title: 'Four Stroke Motorcycle Oil',
      color: 'from-green-500 to-emerald-500',
      description: 'For high-speed, high-temperature gasoline engine operation in high-performance motorcycles. Our stroke motorcycle oil additives enhance thermal stability, deposit control and wear protection.',
      features: [
        'High-speed engine operation support',
        'High-temperature performance',
        'Gasoline engine optimization',
        'Enhanced thermal stability',
        'Superior deposit control',
        'Advanced wear protection',
        'High-performance motorcycle applications',
      ],
    },
    {
      icon: Cog,
      title: 'OEM Gasoline Engine Oil',
      color: 'from-purple-500 to-pink-500',
      description: 'Developed to meet the OEM specifications for passenger car motor oils (PCMO), including those specific to Asian and European manufacturers. Designed to protect engines and enhance fuel efficiency.',
      features: [
        'OEM specification compliance',
        'Asian manufacturer requirements',
        'European manufacturer standards',
        'Engine protection optimization',
        'Fuel efficiency enhancement',
        'PCMO application support',
        'Latest industry profile coverage',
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
            <span className="text-gray-900 font-medium">Engine</span>
          </div>
        </div>
      </section>

      {/* Hero Banner with Animation */}
      <section className="relative bg-gradient-to-br from-blue-900 via-gray-900 to-blue-900 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <h1 className="text-5xl md:text-6xl text-white bg-gradient-to-r from-blue-600 to-cyan-600 px-10 py-5 inline-block shadow-2xl">
              ENGINE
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
              Chemizol delivers high-performance engine oil additives engineered to meet the evolving demands of modern automotive and commercial vehicle markets. Our comprehensive portfolio supports fuel economy, emissions control, wear protection, and thermal stability across diverse engine applications.
            </p>
          </motion.div>

          {/* Product Cards */}
          <div className="space-y-12">
            {engineProducts.map((product, index) => {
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
                        <h2 className="text-3xl md:text-4xl text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                          {product.title}
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                          {product.description}
                        </p>
                        
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                          <h3 className="text-xl text-gray-900 mb-4 flex items-center gap-2">
                            <Shield className="text-blue-600" size={20} />
                            Key Features & Benefits
                          </h3>
                          <div className="grid md:grid-cols-2 gap-3">
                            {product.features.map((feature, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-blue-600 mt-2"></div>
                                <span className="text-gray-700">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6">
                          <p className="text-gray-600 italic">
                            Discover more products in our{' '}
                            <a href="#" className="text-blue-600 hover:text-blue-700 underline font-medium">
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
            className="mt-12 text-center bg-blue-50 p-8 rounded-xl border border-blue-100"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Please{' '}
              <Link to="/contact" className="text-blue-600 hover:text-blue-700 underline font-medium">
                contact
              </Link>{' '}
              to Chemizol representative for datasheets and other specification information
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Ready to Optimize Your Engine Formulations?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-blue-100 mb-10 leading-relaxed"
          >
            Contact our technical team to discover how our engine oil additives can enhance performance and meet the latest industry standards.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 text-lg font-medium"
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
