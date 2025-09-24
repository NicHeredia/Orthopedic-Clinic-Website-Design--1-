import { Card, CardContent } from "./ui/card";
import { 
  Bone, 
  Zap, 
  Heart, 
  Brain, 
  Activity, 
  Stethoscope,
  ChevronRight 
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const surgeryAreas = [
  {
    icon: Bone,
    title: "Cirugía de rodilla",
    description: "Procedimientos completos de reconstrucción de rodilla, artroscopia y reemplazo de articulaciones con soporte quirúrgico avanzado.",
    image: "https://images.unsplash.com/photo-1715531786031-7c4e30a45c62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrbmVlJTIwc3VyZ2VyeSUyMG9ydGhvcGVkaWN8ZW58MXx8fHwxNzU4NDYwMDk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Zap,
    title: "Cirugía de columna",
    description: "Fusión espinal, reemplazo de disco y procedimientos de columna mínimamente invasivos con instrumentación de precisión.",
    image: "https://images.unsplash.com/photo-1649073586751-695a1f9f76de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGluZSUyMHN1cmdlcnklMjBtZWRpY2FsfGVufDF8fHx8MTc1ODQ2MDA5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Heart,
    title: "Cirugía de cadera",
    description: "Reemplazo de cadera, artroscopia y reparación de traumatismos con soluciones integrales de atención posoperatoria.",
    image: "https://images.unsplash.com/photo-1669930605340-801a0be1f5a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZXF1aXBtZW50JTIwb3J0aG9wZWRpY3xlbnwxfHx8fDE3NTg0NjAwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Activity,
    title: "Medicina deportiva",
    description: "Tratamiento de lesiones deportivas, reconstrucción de ligamentos y programas de optimización del rendimiento.",
    image: "https://images.unsplash.com/photo-1545463913-5083aa7359a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaWNhbCUyMHRoZXJhcHklMjByZWhhYmlsaXRhdGlvbnxlbnwxfHx8fDE3NTg0NjAwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Brain,
    title: "Mano y muñeca",
    description: "Microcirugía, liberación del túnel carpiano y procedimientos complejos de reconstrucción de la mano.",
    image: "https://images.unsplash.com/photo-1753487050407-8e92c66d9af4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwb3J0aG9wZWRpYyUyMGRvY3RvciUyMGhlYWx0aGNhcmV8ZW58MXx8fHwxNzU4NDYwMDk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Stethoscope,
    title: "Cirugía de trauma",
    description: "Atención ortopédica de emergencia, reparación de fracturas y reconstrucción de traumatismos complejos.",
    image: "https://images.unsplash.com/photo-1669930605340-801a0be1f5a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwZXF1aXBtZW50JTIwb3J0aG9wZWRpY3xlbnwxfHx8fDE3NTg0NjAwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function SurgeryAreasSection() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Áreas de <span className="text-primary">Cirugía Especializada</span>
          </h2>
          <p className="text-lg text-slate-600">
            Nuestra experiencia abarca múltiples especialidades ortopédicas, brindando asistencia quirúrgica integral y soluciones avanzadas para cada área de atención.
          </p>
        </div>

        {/* Surgery Areas Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {surgeryAreas.map((area, index) => {
            const IconComponent = area.icon;
            return (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-white">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <ImageWithFallback
                      src={area.image}
                      alt={area.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {area.title}
                    </h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {area.description}
                    </p>
                    <div className="flex items-center text-primary group-hover:translate-x-1 transition-transform">
                      <span className="font-medium">Más información</span>
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-primary/5 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              ¿Necesita apoyo quirúrgico especializado?
            </h3>
            <p className="text-slate-600 mb-6">
              Nuestro equipo está listo para brindarle asistencia experta para sus procedimientos quirúrgicos. Contáctenos para hablar sobre sus necesidades específicas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Programar consulta
              </button>
              <button className="px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/5 transition-colors">
                Ver todos los servicios
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}