import { Link } from 'react-router-dom';
import { ArrowRight, Beaker, Droplet, Sparkles, Layers, Users, Award, Globe, HeadphonesIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

export function Homepage() {
  const businessUnits = [
    {
      id: 'additives',
      title: 'Additives',
      description: 'High-performance additives for industrial applications, enhancing product functionality and processing efficiency.',
      icon: <Layers className="w-8 h-8" />,
      link: '/business-units',
      featured: false,
    },
    {
      id: 'personal-care',
      title: 'Personal Care',
      description: 'Premium cosmetic ingredients and formulation support for skincare, haircare, and color cosmetics applications.',
      icon: <Sparkles className="w-8 h-8" />,
      link: '/personal-care',
      featured: true,
    },
    {
      id: 'coating',
      title: 'Coating',
      description: 'Advanced coating solutions for protective, decorative, and specialty applications across multiple industries.',
      icon: <Droplet className="w-8 h-8" />,
      link: '/business-units',
      featured: false,
    },
    {
      id: 'water-treatment',
      title: 'Water Treatment',
      description: 'Comprehensive water treatment chemicals for municipal, industrial, and specialty water management systems.',
      icon: <Beaker className="w-8 h-8" />,
      link: '/business-units',
      featured: false,
    },
  ];

  const whyChemizol = [
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Technical Expertise',
      description: 'Deep industry knowledge and formulation know-how backed by decades of experience.',
    },
    {
      icon: <HeadphonesIcon className="w-12 h-12" />,
      title: 'Application Support',
      description: 'Dedicated technical support teams helping you optimize formulations and solve challenges.',
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'B2B Focus',
      description: 'Tailored solutions for brand owners, R&D teams, and technical managers worldwide.',
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: 'Global Reliability',
      description: 'Consistent quality, supply chain excellence, and regulatory compliance across regions.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1631106321638-d94d9a8f3e1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJvcmF0b3J5JTIwY2hlbWljYWwlMjByZXNlYXJjaHxlbnwxfHx8fDE3Njg4OTI4MjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Laboratory Research"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/95 to-gray-900/80" />
        </div>
        {/* Animated background orbs */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-teal-500 rounded-full blur-3xl"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 md:py-36 lg:py-44">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight"
            >
              Your Global Partner in Chemical Solutions
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed"
            >
              Delivering premium ingredients, technical expertise, and application support to drive innovation across industries.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/business-units"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-md hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Explore Our Solutions
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-md hover:bg-white hover:text-gray-900 transition-all"
              >
                Contact Our Team
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Business Units Section */}
      <section className="py-24 md:py-28 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Business Units</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Specialized solutions across four core areas, serving diverse industries with technical excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {businessUnits.map((unit, index) => (
              <motion.div
                key={unit.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className={unit.featured ? 'md:col-span-2' : ''}
              >
                <Link
                  to={unit.link}
                  className={`group relative overflow-hidden rounded-2xl border transition-all block h-full ${ 
                    unit.featured
                      ? 'border-blue-200 bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-2xl hover:shadow-3xl'
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-xl'
                  }`}
                >
                  <div className="p-8 md:p-10">
                    <div
                      className={`inline-flex items-center justify-center p-4 rounded-xl mb-6 ${
                        unit.featured ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {unit.icon}
                    </div>
                    {unit.featured && (
                      <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full mb-4 uppercase tracking-wider">
                        Featured Unit
                      </div>
                    )}
                    <h3 className={`text-3xl mb-4 ${unit.featured ? 'text-white' : 'text-gray-900'}`}>
                      {unit.title}
                    </h3>
                    <p className={`mb-8 text-lg leading-relaxed ${unit.featured ? 'text-blue-100' : 'text-gray-600'}`}>
                      {unit.description}
                    </p>
                    <div className={`inline-flex items-center gap-2 group-hover:gap-3 transition-all ${
                      unit.featured ? 'text-white' : 'text-gray-900'
                    }`}>
                      <span className="text-lg">Learn More</span>
                      <ArrowRight size={20} />
                    </div>
                  </div>
                  {unit.featured && (
                    <>
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32" />
                      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24" />
                    </>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Chemizol Section */}
      <section className="py-24 md:py-28 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Why Chemizol</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Trusted by leading brands and R&D teams worldwide for our commitment to quality and innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChemizol.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-2xl shadow-md mb-6 text-blue-600 group-hover:shadow-xl group-hover:scale-105 transition-all">
                  {item.icon}
                </div>
                <h3 className="text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-28 bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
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
            Ready to Partner with Us?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-gray-300 mb-10 leading-relaxed"
          >
            Connect with our technical team to discuss your specific requirements and discover how Chemizol can support your innovation goals.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Contact Technical Support
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}