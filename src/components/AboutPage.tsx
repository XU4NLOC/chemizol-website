import { Award, Globe, Users, Target, CheckCircle2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutPage() {
  const values = [
    {
      icon: <Award className="w-10 h-10" />,
      title: 'Quality Excellence',
      description: 'Commitment to delivering the highest quality products that meet global standards.',
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Customer Partnership',
      description: 'Building long-term relationships through technical support and service excellence.',
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: 'Global Reach',
      description: 'Serving markets across APAC, Japan, Korea, Russia with reliable distribution.',
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: 'Innovation Focus',
      description: 'Continuous research and development to meet evolving industry needs.',
    },
  ];

  const industries = [
    'Automotive',
    'Coolant engine',
    'Marine',
    'Industry',
    'Chemical component',
    'Base stock',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl mb-6 leading-tight">Welcome to Chemizol</h1>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              <strong>CHEMIZOL SINGAPORE PTE. LTD.</strong> is launched in Singapore, specializes in producing & distributing industrial lubricant additives as well as specialty lubricants.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Our company represents many renowned international brands of lubricant additives regionally with the desire to provide you with a variety of product types.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              As a manufacturer, Chemizol has its own items in accordance with global technical, environmental, and health standards to serve large potential markets like APAC, Japan, Korea, Russia... and we are also a dedicated private label lubricant manufacturer for customers' requirements.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Our lubricants are: powerful, fuel-efficient, highly durable, and with maximum wear protection, commonly used in the following industries:
            </p>

            <h3 className="text-2xl text-gray-900 mb-6">Metalworking: Neat oil and Water Miscibility Fluids</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {industries.map((industry, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{industry}</span>
                </div>
              ))}
            </div>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Chemizol industrial lubricants can be used for a variety of other applications for regular machine maintenance.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>CHEMIZOL SINGAPORE PTE. LTD</strong> has its own technicality in the lubricant fields for over 10 years and doing B2B / OEM business with other lubricant suppliers worldwide. With the goal to better serve our customers, we recently offered assistance in:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-700">
                  <CheckCircle2 size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Advise the whole formulation of specialty products</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <CheckCircle2 size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Counsel the appropriate lubrication solution</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <CheckCircle2 size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Support for resolving issues with the product</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <CheckCircle2 size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Lab testing service</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-12 text-center">Our Commitment</h2>
            
            <div className="space-y-6 mb-12">
              <p className="text-lg text-gray-700 leading-relaxed">
                CHEMIZOL is not only providing innovative high-performance products but is also supporting the customer by offering competent application advice and broad lab services.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                CHEMIZOL has its own technicality in the lubricant fields for over 10 years and doing B2B / OEM business with other lubricant suppliers worldwide. Standing for the quality of the products, we commit that we deliver for our customers the most efficient and cost-effective solution.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-xl shadow-md mb-6 text-blue-600">
                    {value.icon}
                  </div>
                  <h3 className="text-xl text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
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
          <button className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-xl text-lg mt-8">
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
