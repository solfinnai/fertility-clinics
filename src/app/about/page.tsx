import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About FertilityFinder',
  description: 'Learn about FertilityFinder, the comprehensive directory helping people find the right fertility clinic for their family building journey.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold font-serif text-slate-800 md:text-4xl lg:text-5xl">
          About FertilityFinder
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Your trusted guide to fertility clinics across America
        </p>
      </div>

      <div className="prose prose-lg max-w-none">
        <div className="mb-12">
          <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">Our Mission</h2>
          <p className="text-slate-700 leading-relaxed">
            FertilityFinder exists to help individuals and couples navigate their fertility journey by providing 
            comprehensive, accurate, and up-to-date information about fertility clinics across the United States. 
            We believe that everyone deserves access to clear, helpful information when making important decisions 
            about their reproductive health and family building options.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">What We Offer</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="p-6 rounded-lg bg-slate-50">
              <h3 className="font-semibold text-slate-800 mb-2">Comprehensive Directory</h3>
              <p className="text-slate-600">
                Our database includes 80+ fertility clinics, IVF centers, and reproductive medicine specialists 
                across 20+ states, with detailed information about services, success rates, and patient reviews.
              </p>
            </div>
            <div className="p-6 rounded-lg bg-slate-50">
              <h3 className="font-semibold text-slate-800 mb-2">Success Rate Data</h3>
              <p className="text-slate-600">
                We provide transparent IVF success rate information by age group to help you make informed 
                decisions about your fertility treatment options.
              </p>
            </div>
            <div className="p-6 rounded-lg bg-slate-50">
              <h3 className="font-semibold text-slate-800 mb-2">Patient Reviews</h3>
              <p className="text-slate-600">
                Real experiences from thousands of patients provide insights into clinic quality, 
                staff compassion, and overall patient satisfaction.
              </p>
            </div>
            <div className="p-6 rounded-lg bg-slate-50">
              <h3 className="font-semibold text-slate-800 mb-2">Search & Filter Tools</h3>
              <p className="text-slate-600">
                Find clinics by location, specialty, insurance acceptance, and specific services 
                to match your unique needs and preferences.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">Our Commitment</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <svg className="h-6 w-6 text-[#7c5cbf] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-slate-800">Accuracy & Transparency</h3>
                <p className="text-slate-600">
                  We strive to provide accurate, up-to-date information about fertility clinics and 
                  are transparent about our data sources and methodology.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="h-6 w-6 text-[#7c5cbf] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-slate-800">Patient Privacy</h3>
                <p className="text-slate-600">
                  We respect patient privacy and do not collect or share personal health information. 
                  All reviews and data are anonymized and aggregated.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="h-6 w-6 text-[#7c5cbf] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-slate-800">Inclusivity</h3>
                <p className="text-slate-600">
                  We believe fertility care should be accessible to all individuals and couples, 
                  regardless of sexual orientation, gender identity, or relationship status.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">Understanding Fertility Care</h2>
          <p className="text-slate-700 leading-relaxed mb-6">
            The fertility journey can be complex and overwhelming. Our goal is to simplify the process of 
            finding the right care by providing clear, comprehensive information about your options.
          </p>
          
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4">
              <div className="text-3xl mb-2">🏥</div>
              <h3 className="font-semibold text-slate-800 mb-1">Fertility Clinics</h3>
              <p className="text-sm text-slate-600">
                Full-service reproductive medicine centers offering comprehensive fertility treatments
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">🧬</div>
              <h3 className="font-semibold text-slate-800 mb-1">IVF Centers</h3>
              <p className="text-sm text-slate-600">
                Specialized centers focusing on in vitro fertilization and advanced reproductive technologies
              </p>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl mb-2">⚕️</div>
              <h3 className="font-semibold text-slate-800 mb-1">RE Specialists</h3>
              <p className="text-sm text-slate-600">
                Reproductive endocrinologists specializing in hormone-related fertility issues
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">Data Sources</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Our clinic information is compiled from multiple trusted sources:
          </p>
          <ul className="space-y-2 text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-[#7c5cbf] font-bold">•</span>
              CDC SART (Society for Assisted Reproductive Technology) data
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7c5cbf] font-bold">•</span>
              Clinic websites and official publications
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7c5cbf] font-bold">•</span>
              Patient review platforms and surveys
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7c5cbf] font-bold">•</span>
              Medical professional directories
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-[#7c5cbf]/10 to-[#c4637e]/10 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold font-serif text-slate-800 mb-4">Ready to Start Your Journey?</h2>
          <p className="text-slate-700 mb-6">
            Explore our comprehensive directory to find the right fertility clinic for your needs.
          </p>
          <Link
            href="/clinics"
            className="inline-flex items-center gap-2 rounded-lg bg-[#7c5cbf] px-6 py-3 text-white font-semibold hover:bg-[#6949a3] transition"
          >
            Find Fertility Clinics
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}