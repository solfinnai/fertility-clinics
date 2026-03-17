import { getStateName } from '@/data/states';

interface StatePageContentProps {
  state: string;
}

export default function StatePageContent({ state }: StatePageContentProps) {
  const stateName = getStateName(state);

  // State-specific information
  const stateInfo: Record<string, { description: string; fertility_laws: string[]; insurance_coverage: string; notable_facts: string[] }> = {
    CA: {
      description: "California is home to some of the world's leading fertility clinics and reproductive medicine research centers. The state has progressive fertility laws and strong insurance coverage requirements.",
      fertility_laws: [
        "Insurance coverage required for fertility treatments",
        "Same-sex marriage recognized",
        "Gestational surrogacy legal and regulated",
        "No age restrictions for fertility treatments"
      ],
      insurance_coverage: "California requires health insurance plans to offer fertility coverage, including IVF, for eligible patients.",
      notable_facts: [
        "Home to Stanford, UCSF, and USC fertility programs",
        "Leading state in fertility research and innovation",
        "High concentration of reproductive endocrinologists",
        "Strong LGBTQ+ family building support"
      ]
    },
    NY: {
      description: "New York is a major hub for fertility medicine with world-renowned clinics and academic medical centers. The state has comprehensive fertility insurance coverage laws.",
      fertility_laws: [
        "Comprehensive fertility insurance coverage mandated",
        "Same-sex marriage recognized",
        "Gestational surrogacy legal since 2021",
        "Strong patient protection laws"
      ],
      insurance_coverage: "New York requires insurance plans to cover fertility treatments including IVF, with some of the most comprehensive coverage in the US.",
      notable_facts: [
        "Cornell was first to achieve IVF pregnancy in US",
        "High concentration of fertility specialists",
        "Leading fertility research institutions",
        "Strong reproductive rights protections"
      ]
    },
    TX: {
      description: "Texas has a growing number of fertility clinics and reproductive medicine centers, serving one of the largest populations in the US.",
      fertility_laws: [
        "Limited insurance coverage requirements",
        "Same-sex marriage recognized federally",
        "Gestational surrogacy legal with restrictions",
        "Some restrictions on certain procedures"
      ],
      insurance_coverage: "Texas has limited fertility insurance coverage requirements. Most treatments are self-pay or through employer benefits.",
      notable_facts: [
        "Large number of fertility clinics statewide",
        "Growing fertility tourism destination",
        "Major medical centers in Houston and Dallas",
        "Diverse patient population"
      ]
    },
    FL: {
      description: "Florida offers numerous fertility clinics with many specializing in international patients and cutting-edge treatments.",
      fertility_laws: [
        "No fertility insurance mandate",
        "Same-sex marriage recognized",
        "Gestational surrogacy legal",
        "Some restrictions on research"
      ],
      insurance_coverage: "Florida does not mandate fertility insurance coverage. Most treatments are self-pay or through employer benefits.",
      notable_facts: [
        "Popular destination for fertility tourism",
        "Many clinics serving international patients",
        "Strong reproductive medicine programs",
        "Year-round treatment availability"
      ]
    }
  };

  const info = stateInfo[state] || {
    description: `${stateName} offers fertility clinics and reproductive medicine services to help families grow.`,
    fertility_laws: ["Varies by clinic and situation"],
    insurance_coverage: "Insurance coverage varies by plan and employer.",
    notable_facts: [`Growing fertility care options in ${stateName}`]
  };

  return (
    <div className="mt-16 border-t border-slate-200 pt-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-2xl font-bold font-serif text-slate-800 mb-6">
          Fertility Treatment in {stateName}
        </h2>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-slate-700 leading-relaxed mb-8">
            {info.description}
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Insurance Coverage</h3>
              <p className="text-slate-700 leading-relaxed">
                {info.insurance_coverage}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Key Laws & Regulations</h3>
              <ul className="space-y-2">
                {info.fertility_laws.map((law, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <svg className="h-5 w-5 text-[#7c5cbf] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-700">{law}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Notable Facts</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {info.notable_facts.map((fact, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-slate-50">
                  <span className="text-[#7c5cbf] text-lg">•</span>
                  <span className="text-slate-700">{fact}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-6 rounded-lg bg-[#7c5cbf]/5 border border-[#7c5cbf]/10">
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Getting Started</h3>
            <p className="text-slate-700 leading-relaxed">
              When choosing a fertility clinic in {stateName}, consider factors such as success rates, 
              insurance acceptance, location convenience, and the range of services offered. 
              Schedule consultations with multiple clinics to find the best fit for your specific needs and situation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}