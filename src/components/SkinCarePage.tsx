import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight, Sparkles, Droplets, Shield, Leaf, Sun, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function SkinCarePage() {
  const ingredients = [
    {
      icon: Sparkles,
      title: 'Advanced Actives',
      description: 'Clinically supported bioactives that target visible skin concerns such as aging, uneven tone, and sensitivity.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Leaf,
      title: 'Bio-Extract Complexes',
      description: 'Botanical and fermentation-derived extracts that deliver hydration, antioxidant protection, and soothing comfort.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Zap,
      title: 'Peptides & Biotechnological Ingredients',
      description: 'Signal peptides and biotech molecules that support collagen production, improve elasticity, and enhance skin renewal.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Droplets,
      title: 'Hydration Systems',
      description: 'Film-forming humectants and moisture-retaining complexes designed for long-lasting hydration and skin softness.',
      color: 'from-blue-400 to-teal-400',
    },
    {
      icon: Sparkles,
      title: 'Emollients & Sensory Enhancers',
      description: 'Natural oils, esters, and silicone alternatives that improve spreadability and create luxurious textures with a smooth finish.',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: Shield,
      title: 'Functional & Protection Systems',
      description: 'Antioxidants and barrier-supporting ingredients that protect skin from oxidative stress, pollution, and blue light exposure.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Sun,
      title: 'Exfoliation & Skin Renewal',
      description: 'AHA, BHA, and PHA systems that gently promote cell turnover and improve clarity and smoothness.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Shield,
      title: 'Preservatives & Protection Systems',
      description: 'Comprehensive natural and synthetic systems that ensure safety, product integrity, and long-term stability.',
      color: 'from-gray-500 to-slate-500',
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
            <Link to="/personal-care" className="hover:text-blue-600 transition-colors">
              Personal Care
            </Link>
            <ChevronRight size={16} />
            <span className="text-gray-900 font-medium">Skin Care</span>
          </div>
        </div>
      </section>

      {/* Hero Banner with Animation */}
      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <h1 className="text-5xl md:text-6xl text-white bg-gradient-to-r from-blue-600 to-teal-600 px-10 py-5 inline-block shadow-2xl">
              SKIN CARE
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section with Animation */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100"
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong className="text-blue-600">Chemizol Biotech</strong> provides next-generation ingredient solutions developed through biotechnology, natural actives, and advanced formulation science. We understand the challenges formulators face in creating products that are both highly effective and sensorially appealing, while maintaining long-term stability and clean-label compliance. Our skin care portfolio is built to address these needs, offering proven actives and functional ingredients that help restore skin vitality, strengthen the barrier, and protect against environmental stress.
              </p>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-5xl text-gray-900 mt-16 mb-12 text-center"
            >
              Our Ingredients
            </motion.h2>

            {/* Ingredient Cards Grid */}
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {ingredients.map((ingredient, index) => {
                const Icon = ingredient.icon;
                return (
                  <motion.div
                    key={ingredient.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                  >
                    <div className={`h-2 bg-gradient-to-r ${ingredient.color}`}></div>
                    <div className="p-6 md:p-8">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${ingredient.color} shadow-lg`}>
                          <Icon className="text-white" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl md:text-2xl text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                            {ingredient.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed">
                            {ingredient.description}
                          </p>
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
        </div>
      </section>

      {/* CTA Section with Animation */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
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
            Ready to Elevate Your Skin Care Formulations?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-blue-100 mb-10 leading-relaxed"
          >
            Contact our team to discover innovative skin care ingredients that deliver visible results and exceptional sensory experiences.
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
