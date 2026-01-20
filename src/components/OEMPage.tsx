import { Award, Cog, FlaskConical, PackageCheck } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function OEMPage() {
  const processMedia = [
    {
      title: 'Industrial cleaners',
      description: 'Water miscible and based on solvents (cold cleaners)',
    },
    {
      title: 'Temporary rust protection',
      description: 'Water miscible, oil based and based on hydrocarbon solvents',
    },
    {
      title: 'Special formulations',
      description: "Many special formulations according to customer's requirements",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-8">
            <Cog className="w-10 h-10" />
          </div>
          <p className="text-lg uppercase tracking-wider mb-4">CHEMIZOL</p>
          <h1 className="text-5xl md:text-6xl mb-6 leading-tight">Branded</h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            <strong>People choose to work with an OEM because of their quality, expertise and the relationship they forge.</strong> Having a partner who understands what your business does, what it needs, and with the tools to help is an advantage of working with an original equipment manufacturer – not just today but for the future too. There is a place for aftermarket parts but the front of the pack is reserved for OEM parts.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-12">
            Whether you are brand new to the market or a seasoned player, our OEM lubricant manufacturing is here to realise your vision and bring it to life. This means creating high-performance lubricants according to your needs in attractive pack designs and sizes.
          </p>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl text-gray-900 mb-6">Process media:</h2>
              <p className="text-gray-700 mb-6">
                For the entire process chain in bearing, automotive and automotive supply industry:
              </p>
              
              <div className="space-y-6">
                {processMedia.map((item, index) => (
                  <div key={index}>
                    <h3 className="text-lg text-gray-900 mb-2 flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
                      <strong>{item.title}:</strong>
                    </h3>
                    <p className="text-gray-700 ml-4">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1764114441123-586d13fc6ece?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWFudWZhY3R1cmluZyUyMGZhY2lsaXR5fGVufDF8fHx8MTc2ODg1MzUwNnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="OEM Manufacturing"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-16 text-center">OEM Advantages</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-xl mb-6">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Quality Assurance</h3>
              <p className="text-gray-600 leading-relaxed">
                Premium formulations meeting the highest industry standards and specifications.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-xl mb-6">
                <FlaskConical className="w-10 h-10" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Custom Formulation</h3>
              <p className="text-gray-600 leading-relaxed">
                Tailored solutions designed specifically for your application requirements.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-xl mb-6">
                <PackageCheck className="w-10 h-10" />
              </div>
              <h3 className="text-xl text-gray-900 mb-3">Brand Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Attractive packaging designs and flexible sizing options for your brand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Ready to Build Your Brand?</h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Partner with Chemizol for premium OEM lubricant manufacturing solutions tailored to your business needs.
          </p>
          <button className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-xl">
            Contact OEM Team
          </button>
        </div>
      </section>
    </div>
  );
}
