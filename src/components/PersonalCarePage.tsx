import { ArrowRight, Sparkles, Droplets, Leaf, Shield, Award, FlaskConical, Microscope, Target, TrendingUp, CheckCircle2, FileText, Beaker } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PersonalCarePage() {
  const technicalCapabilities = [
    {
      icon: <FlaskConical className="w-8 h-8" />,
      title: 'Advanced R&D Laboratory',
      description: 'State-of-the-art formulation facilities equipped with cutting-edge analytical instruments for ingredient testing, stability studies, and performance validation.',
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: 'Technical Expertise',
      description: 'Team of cosmetic chemists and application scientists with extensive experience in personal care formulation and ingredient optimization.',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Market-Driven Innovation',
      description: 'Deep understanding of global beauty trends, consumer preferences, and regulatory landscapes to guide product development strategies.',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Performance Testing',
      description: 'Comprehensive in-vitro and ex-vivo testing capabilities including efficacy studies, sensory evaluation, and claim substantiation support.',
    },
  ];

  const categories = [
    {
      id: 'skincare',
      title: 'Skincare Ingredients',
      description: 'Advanced active ingredients and functional materials for anti-aging, hydration, brightening, and skin barrier protection.',
      icon: <Droplets className="w-8 h-8" />,
      subcategories: [
        {
          name: 'Active Ingredients',
          items: ['Peptides & Proteins', 'Botanical Extracts', 'Vitamins & Antioxidants', 'Biomimetic Actives'],
        },
        {
          name: 'Functional Ingredients',
          items: ['Emollients & Moisturizers', 'Humectants', 'Texturizers', 'Film Formers'],
        },
      ],
    },
    {
      id: 'haircare',
      title: 'Haircare Solutions',
      description: 'Performance ingredients for conditioning, styling, color protection, and scalp health applications.',
      icon: <Sparkles className="w-8 h-8" />,
      subcategories: [
        {
          name: 'Conditioning Systems',
          items: ['Cationic Polymers', 'Silicones & Alternatives', 'Natural Conditioning Agents', 'Protein Derivatives'],
        },
        {
          name: 'Styling & Treatment',
          items: ['Film Formers & Polymers', 'Rheology Modifiers', 'Bond Builders', 'Scalp Care Actives'],
        },
      ],
    },
    {
      id: 'sun-care',
      title: 'Sun Care & Protection',
      description: 'UV filters, antioxidants, and formulation aids for effective and aesthetically pleasing sun protection products.',
      icon: <Shield className="w-8 h-8" />,
      subcategories: [
        {
          name: 'UV Protection',
          items: ['Organic UV Filters', 'Inorganic UV Filters', 'SPF Boosters', 'Photostabilizers'],
        },
        {
          name: 'Supporting Ingredients',
          items: ['Antioxidants', 'Water-Resistant Polymers', 'Sensory Enhancers', 'Blue Light Protection'],
        },
      ],
    },
    {
      id: 'color-cosmetics',
      title: 'Color Cosmetics',
      description: 'Pigments, binders, and functional ingredients for makeup formulations with excellent sensory and performance profiles.',
      icon: <Award className="w-8 h-8" />,
      subcategories: [
        {
          name: 'Color & Effect',
          items: ['Treated Pigments', 'Pearls & Micas', 'Color Lakes', 'Special Effect Pigments'],
        },
        {
          name: 'Base Ingredients',
          items: ['Film Formers & Binders', 'Emollients & Oils', 'Waxes & Structurants', 'Texture Modifiers'],
        },
      ],
    },
  ];

  const differentiators = [
    {
      icon: <Leaf className="w-10 h-10" />,
      title: 'Clean Beauty & Sustainability',
      points: [
        'Natural and naturally-derived ingredient portfolio',
        'Bio-based and renewable raw materials',
        'COSMOS, NATRUE, and organic certifications',
        'Sustainable sourcing and ethical supply chain',
      ],
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Regulatory Excellence',
      points: [
        'Global regulatory compliance support',
        'Complete documentation packages (INCI, CAS, safety data)',
        'China NMPA, EU, US FDA expertise',
        'Microplastic-free formulation alternatives',
      ],
    },
    {
      icon: <Beaker className="w-10 h-10" />,
      title: 'Technical Partnership',
      points: [
        'Custom formulation development',
        'Stability and compatibility testing',
        'Sensory and texture optimization',
        'Scale-up and manufacturing support',
      ],
    },
  ];

  const applications = [
    {
      category: 'Anti-Aging & Rejuvenation',
      solutions: ['Wrinkle reduction', 'Skin firmness', 'Elasticity improvement', 'Cell regeneration'],
    },
    {
      category: 'Hydration & Barrier',
      solutions: ['Deep moisturization', 'Barrier repair', 'Transepidermal water loss prevention', 'Long-lasting hydration'],
    },
    {
      category: 'Brightening & Even Tone',
      solutions: ['Dark spot reduction', 'Radiance enhancement', 'Pigmentation control', 'Skin tone uniformity'],
    },
    {
      category: 'Sensory & Texture',
      solutions: ['Lightweight feel', 'Silky smooth application', 'Fast absorption', 'Non-greasy finish'],
    },
  ];

  return (
    <div>
      {/* Hero Section - Premium & Technical */}
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full mb-6 shadow-lg">
                <Sparkles size={18} />
                <span className="text-sm tracking-wide">FEATURED BUSINESS UNIT</span>
              </div>
              <h1 className="text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
                Personal Care Excellence
              </h1>
              <p className="text-xl text-gray-600 mb-4 leading-relaxed">
                Premium cosmetic ingredients backed by advanced formulation science and technical expertise.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Delivering innovation in skincare, haircare, sun care, and color cosmetics through cutting-edge research, regulatory excellence, and dedicated application support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-md hover:bg-blue-700 transition-colors shadow-lg">
                  Request Technical Documentation
                  <ArrowRight size={20} />
                </button>
                <button className="inline-flex items-center justify-center gap-2 border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-md hover:bg-gray-900 hover:text-white transition-colors">
                  Schedule Consultation
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1722407348192-a44ce83704da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMGluZ3JlZGllbnQlMjBsYWJvcmF0b3J5fGVufDF8fHx8MTc2ODg5NDIxN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Personal Care Laboratory"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full opacity-40 blur-3xl -z-10" />
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-40 blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Technical Capabilities - High-level expertise showcase */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Technical Capabilities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Advanced infrastructure and expertise supporting innovation from ingredient selection through to commercial formulation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technicalCapabilities.map((capability, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-all"
              >
                <div className="inline-flex items-center justify-center p-4 bg-blue-50 text-blue-600 rounded-xl mb-6">
                  {capability.icon}
                </div>
                <h3 className="text-xl text-gray-900 mb-3">{capability.title}</h3>
                <p className="text-gray-600 leading-relaxed">{capability.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories - Comprehensive ingredient portfolio */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Ingredient Portfolio</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive range of high-performance ingredients addressing every aspect of personal care formulation.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="inline-flex items-center justify-center p-3 bg-blue-50 text-blue-600 rounded-xl flex-shrink-0">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl text-gray-900 mb-2">{category.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{category.description}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {category.subcategories.map((sub, idx) => (
                    <div key={idx} className="border-t border-gray-100 pt-6">
                      <h4 className="text-sm uppercase tracking-wider text-gray-500 mb-3">{sub.name}</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {sub.items.map((item, itemIdx) => (
                          <div key={itemIdx} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle2 size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  View Full Category
                  <ArrowRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Solutions */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Application Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Targeted ingredient solutions designed to meet specific formulation challenges and consumer benefits.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {applications.map((app, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-xl p-8"
              >
                <h3 className="text-xl text-gray-900 mb-4">{app.category}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {app.solutions.map((solution, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                      <span className="text-sm">{solution}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Differentiators - What sets Personal Care apart */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6">Why Chemizol Personal Care</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Beyond ingredients—comprehensive support that differentiates our personal care division.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {differentiators.map((diff, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500/20 text-blue-300 rounded-xl mb-6">
                  {diff.icon}
                </div>
                <h3 className="text-2xl mb-6">{diff.title}</h3>
                <ul className="space-y-3">
                  {diff.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300">
                      <CheckCircle2 size={20} className="text-green-400 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Laboratory - Detailed technical support */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1765726951362-df46f5a74cdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGZvcm11bGF0aW9uJTIwcmVzZWFyY2h8ZW58MXx8fHwxNzY4ODk0MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Application Laboratory"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-blue-200 rounded-2xl opacity-30 blur-3xl -z-10" />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Application Laboratory</h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our dedicated personal care application laboratory provides comprehensive technical support from concept to commercialization.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <FlaskConical className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-900 mb-2">Custom Formulation Development</h4>
                    <p className="text-gray-600">Tailored formulations designed to meet your specific performance, sensory, and regulatory requirements.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Microscope className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-900 mb-2">Performance & Stability Testing</h4>
                    <p className="text-gray-600">Comprehensive analytical testing including stability studies, compatibility screening, and efficacy validation.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-900 mb-2">Sensory Optimization</h4>
                    <p className="text-gray-600">Expert guidance on texture, feel, and aesthetic properties to achieve desired consumer experience.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg text-gray-900 mb-2">Documentation & Regulatory Support</h4>
                    <p className="text-gray-600">Complete technical documentation packages and regulatory guidance for global market compliance.</p>
                  </div>
                </div>
              </div>

              <button className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-lg">
                Schedule Lab Visit
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Strong call to action */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-8">
            <Sparkles className="w-10 h-10" />
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">Partner with Our Personal Care Team</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-3xl mx-auto">
            Access premium ingredients, advanced formulation expertise, and comprehensive technical support to bring your personal care innovations to market.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors shadow-xl">
              Request Sample Kit
              <ArrowRight size={20} />
            </button>
            <button className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
              Download Product Catalog
              <FileText size={20} />
            </button>
          </div>

          <div className="mt-16 pt-12 border-t border-white/20">
            <p className="text-blue-100 mb-4">Looking for other business units?</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="/business-units" className="text-white hover:text-blue-200 transition-colors">
                Additives
              </a>
              <span className="text-white/30">•</span>
              <a href="/business-units" className="text-white hover:text-blue-200 transition-colors">
                Coating
              </a>
              <span className="text-white/30">•</span>
              <a href="/business-units" className="text-white hover:text-blue-200 transition-colors">
                Water Treatment
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
