const partners = [
  { name: "City Medical Center", logo: "CMC" },
  { name: "Regional Hospital Network", logo: "RHN" },
  { name: "Athletic Performance Clinic", logo: "APC" },
  { name: "Spine Care Institute", logo: "SCI" },
  { name: "Emergency Medical Center", logo: "EMC" },
  { name: "Rehabilitation Institute", logo: "RI" },
  { name: "Sports Medicine Group", logo: "SMG" },
  { name: "Orthopedic Specialists", logo: "OS" },
  { name: "Physical Therapy Center", logo: "PTC" },
  { name: "Joint Replacement Institute", logo: "JRI" },
  { name: "Trauma Surgery Center", logo: "TSC" },
  { name: "Community Health Network", logo: "CHN" }
];

export function PartnersSection() {
  return (
    <section id="partners" className="py-10 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
           Con la confianza de las<span className="text-primary">Principales Instituciones Sanitarias</span>
          </h2>
          <p className="text-lg text-slate-600">
            Nos enorgullece asociarnos con prestigiosos hospitales, clínicas y centros médicos de toda la región para brindar soluciones excepcionales en atención ortopédica.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-16">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="group flex flex-col items-center justify-center p-6 bg-slate-50 rounded-lg hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-slate-200"
            >
              {/* Logo Placeholder */}
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <span className="text-primary font-bold text-lg">
                  {partner.logo}
                </span>
              </div>
              
              {/* Partner Name */}
              <h3 className="text-center font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                {partner.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}