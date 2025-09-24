import { CheckCircle, Heart, Users, Shield } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1545463913-5083aa7359a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNhbCUyMHRoZXJhcHklMjByZWhhYmlsaXRhdGlvbnxlbnwxfHx8fDE3NTg0NjAwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Physical therapy and rehabilitation services"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">
                Su socio de confianza en 
                <span className="text-primary"> Cuidado Ortopédico</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Con más de 15 años de experiencia, Zion Cirugia | Implantes se dedica a brindar soluciones ortopédicas integrales y asistencia quirúrgica a profesionales de la salud y pacientes. Nuestro compromiso con la excelencia y la innovación es la base de todo lo que hacemos.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Atención centrada en el paciente</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Cada solución está diseñada para mejorar los resultados y la calidad de vida del paciente.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Seguro de calidad</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Todos los productos cumplen con los más altos estándares y certificaciones médicas.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Equipo de expertos</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Profesionales experimentados que apoyan a proveedores de atención médica en todo el país.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Resultados comprobados</h4>
                  <p className="text-sm text-slate-600 mt-1">
                    Miles de casos exitosos y socios de salud satisfechos.
                  </p>
                </div>
              </div>
            </div>

            {/* Mission Statement */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h4 className="font-semibold text-slate-900 mb-2">Nuestra Mision</h4>
              <p className="text-slate-700">
                Mejorar la calidad de la atención ortopédica ofreciendo productos innovadores, un servicio excepcional y un apoyo integral a los profesionales sanitarios y a sus pacientes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}