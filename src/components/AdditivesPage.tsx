import { ArrowRight, Layers, CheckCircle2, Wrench, Factory, FlaskConical, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AdditivesPage() {
  const industries = [
    'Automotive',
    'Coolant engine',
    'Marine',
    'Industry',
    'Chemical component',
    'Base stock',
  ];

  const services = [
    'Advise the whole formulation of specialty products',
    'Counsel the appropriate lubrication solution',
    'Support for resolving issues with the product',
    'Lab testing service',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center justify-center p-4 bg-white/10 rounded-xl mb-6">
              <Layers className="w-12 h-12" />
            </div>
            <h1 className="text-5xl md:text-6xl mb-6 leading-tight">Additives</h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-4">
              <strong>Chemizol Additive</strong> specializes in producing & distributing industrial lubricant additives as well as specialty lubricants. Our company represents many renowned international brands of lubricant additives regionally with the desire to provide you with a variety of product types.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                As a manufacturer, Chemizol has its own items in accordance with global technical, environmental, and health standards to serve large potential markets like APAC, Japan, Korea, Russia... and we are also a dedicated private label lubricant manufacturer for customers' requirements.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Our lubricants are powerful, fuel-efficient, highly durable, and with maximum wear protection, commonly used in the following industries:
              </p>

              <h3 className="text-xl text-gray-900 mb-4">Metalworking: Neat oil and Water Miscibility Fluids</h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                {industries.map((industry, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-green-600 flex-shrink-0" />
                    <span className="text-gray-700">{industry}</span>
                  </div>
                ))}
              </div>

              <p className="text-gray-700 mt-6 leading-relaxed">
                Chemizol industrial lubricants can be used for a variety of other applications for regular machine maintenance.
              </p>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758685848521-ff7e4d136384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaWNhbCUyMGZvcm11bGF0aW9uJTIwc2NpZW5jZXxlbnwxfHx8fDE3Njg4OTI4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Additives Manufacturing"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-6 text-center">Technical Expertise</h2>
            <p className="text-xl text-gray-600 mb-12 text-center leading-relaxed">
              <strong>Chemizol Additive</strong> has its own technicality in the lubricant fields for over 12 years and doing B2B / OEM business with other lubricant suppliers worldwide.
            </p>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              With the goal of better serving our customers, we recently offered assistance in:
            </p>

            <div className="space-y-4 mb-12">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-4 bg-white rounded-lg p-6 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 size={20} className="text-blue-600" />
                  </div>
                  <p className="text-lg text-gray-700">{service}</p>
                </div>
              ))}
            </div>

            <p className="text-lg text-gray-700 leading-relaxed">
              This additional service acts as a commitment on our part to deliver our customers the most efficient and cost-effective solution.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-16 text-center">Our Capabilities</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-xl mb-6">
                <Factory className="w-10 h-10" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Manufacturing Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                State-of-the-art production facilities ensuring consistent quality and performance.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-xl mb-6">
                <FlaskConical className="w-10 h-10" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Formulation Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Expert technical guidance for custom formulations and product optimization.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-xl mb-6">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Quality Assurance</h3>
              <p className="text-gray-600 leading-relaxed">
                Rigorous testing and compliance with global technical and environmental standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl mb-6">
            Unlock the potential of lubrication: partner with us for cutting-edge additive solutions!
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Contact our technical team to discuss your lubrication requirements and discover how Chemizol Additive can optimize your formulations.
          </p>
          <button className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-xl text-lg">
            Get Started Today
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
