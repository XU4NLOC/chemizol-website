import { Link } from 'react-router-dom';
import { ArrowRight, Home, ChevronRight, Sparkles, Droplets, Shield, Scissors, Wind, Layers, Zap, Sun, Heart, Leaf } from 'lucide-react';
import { motion } from 'motion/react';

export function HairCarePage() {
  const ingredients = [
    {
      icon: Sparkles,
      title: 'Conditioning Agents',
      description: 'High-performance cationic polymers and quaternary compounds that improve detangling, softness, and manageability while reducing frizz.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Protein & Bond Repair Systems',
      description: 'Hydrolyzed proteins and biomimetic actives that strengthen the hair shaft, restore elasticity, and repair damage from chemical treatments and heat styling.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Heart,
      title: 'Scalp Care Actives',
      description: 'Soothing botanicals, anti-irritant complexes, and microbiome-supporting ingredients that promote scalp health, reduce flaking, and support a balanced environment for healthy hair growth.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Droplets,
      title: 'Moisturizing & Hydration Systems',
      description: 'Film-forming humectants and moisture-locking complexes that provide long-lasting hydration, improve hair flexibility, and prevent dryness.',
      color: 'from-blue-400 to-teal-400',
    },
    {
      icon: Sparkles,
      title: 'Silicones & Alternatives',
      description: 'A range of traditional and next-generation silicone technologies, along with natural alternatives, that enhance shine, smoothness, and heat protection without buildup.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Layers,
      title: 'Surfactants & Cleansing Systems',
      description: 'Mild, sulfate-free cleansing agents and synergistic surfactant blends that effectively remove impurities while maintaining natural moisture balance and minimizing irritation.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Wind,
      title: 'Styling & Hold Polymers',
      description: 'Versatile film-forming polymers that provide flexible or firm hold, humidity resistance, and styling memory without stiffness or flaking.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Sun,
      title: 'UV & Color Protection',
      description: 'UV filters and antioxidant systems designed to protect hair color from fading and shield keratin structures from environmental damage.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Zap,
      title: 'Anti-Dandruff & Anti-Aging Actives',
      description: 'Targeted actives that reduce dandruff, control sebum production, and address signs of hair aging such as thinning, loss of density, and reduced vitality.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Leaf,
      title: 'Botanical Extracts & Natural Oils',
      description: 'Plant-derived extracts and nourishing oils that deliver vitamins, fatty acids, and antioxidants to enhance hair health, shine, and resilience.',
      color: 'from-green-600 to-lime-500',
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
            <span className="text-gray-900 font-medium">Hair Care</span>
          </div>
        </div>
      </section>

      {/* Hero Banner with Animation */}
      <section className="relative bg-gradient-to-br from-purple-900 via-pink-900 to-purple-900 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-pink-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            <h1 className="text-5xl md:text-6xl text-white bg-gradient-to-r from-purple-600 to-pink-600 px-10 py-5 inline-block shadow-2xl">
              HAIR CARE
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
                <strong className="text-purple-600">Chemizol Biotech</strong> specializes in advanced ingredient solutions designed to transform hair care formulations. We understand the challenges formulators face in balancing performance, sensory quality, and consumer demands for cleaner, more sustainable products. Our hair care portfolio combines proven actives, conditioning systems, and functional ingredients that deliver visible improvements in hair strength, smoothness, manageability, and shine.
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
                    transition={{ duration: 0.5, delay: index * 0.08 }}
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
                          <h3 className="text-xl md:text-2xl text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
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
              className="mt-12 text-center bg-purple-50 p-8 rounded-xl border border-purple-100"
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                Please{' '}
                <Link to="/contact" className="text-purple-600 hover:text-purple-700 underline font-medium">
                  contact
                </Link>{' '}
                to Chemizol representative for datasheets and other specification information
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section with Animation */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-purple-900 via-pink-800 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl mb-6"
          >
            Ready to Transform Your Hair Care Formulations?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-purple-100 mb-10 leading-relaxed"
          >
            Contact our team to discover innovative hair care ingredients that deliver salon-quality results and exceptional performance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-lg hover:bg-purple-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 text-lg font-medium"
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
