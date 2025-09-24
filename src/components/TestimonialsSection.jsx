import { Card, CardContent } from "./ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dra. Sarah Martínez",
    role: "Cirujana Ortopédica",
    hospital: "Centro Médico de la Ciudad",
    content: "Zion ha sido nuestro socio de confianza por más de 5 años. Su apoyo quirúrgico y la calidad de sus productos son excepcionales. La experiencia de su equipo ha mejorado significativamente los resultados de nuestros pacientes.",
    rating: 5,
    avatar: "SM"
  },
  {
    name: "Dr. Michael Chen",
    role: "Especialista en Medicina Deportiva", 
    hospital: "Clínica de Rendimiento Atlético",
    content: "La variedad de productos ortopédicos y el nivel de apoyo que recibimos son sobresalientes. Zion entiende nuestras necesidades y ofrece soluciones que realmente marcan la diferencia.",
    rating: 5,
    avatar: "MC"
  },
  {
    name: "Dra. Emily Rodríguez",
    role: "Directora de Fisioterapia",
    hospital: "Instituto de Rehabilitación",
    content: "Trabajar con Zion ha transformado nuestros programas de rehabilitación. Sus productos son confiables, efectivos, y nuestros pacientes logran tiempos de recuperación más rápidos.",
    rating: 5,
    avatar: "ER"
  },
  {
    name: "Dr. James Wilson",
    role: "Jefe de Ortopedia",
    hospital: "Red Hospitalaria Regional",
    content: "El apoyo integral y las soluciones innovadoras de Zion han elevado a todo nuestro departamento de ortopedia. Altamente recomendado para cualquier centro de salud.",
    rating: 5,
    avatar: "JW"
  },
  {
    name: "Dra. Lisa Thompson",
    role: "Especialista en Columna",
    hospital: "Centro de Cuidado de la Columna",
    content: "El apoyo de Zion en cirugía de columna es inigualable. Su equipo entiende la complejidad de los procedimientos espinales y nos brinda exactamente lo que necesitamos para obtener resultados exitosos.",
    rating: 5,
    avatar: "LT"
  },
  {
    name: "Dr. Robert Davis",
    role: "Cirujano de Trauma",
    hospital: "Centro Médico de Emergencias",
    content: "En situaciones de trauma, necesitamos socios confiables. Zion ofrece calidad constante y respuesta rápida cuando más lo necesitamos. Son una parte integral de nuestro equipo.",
    rating: 5,
    avatar: "RD"
  }

];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
           Lo que dicen los <span className="text-primary">Doctores </span>
          </h2>
          <p className="text-lg text-slate-600">
            Contamos con la confianza de importantes instituciones médicas y profesionales de la salud de toda la región por nuestra excelencia en atención ortopédica.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border-0 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary/20" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-700 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary font-semibold">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-slate-600">
                      {testimonial.role}
                    </p>
                    <p className="text-sm text-primary">
                      {testimonial.hospital}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">98%</div>
              <div className="text-slate-600">Satisfacción del cliente</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-slate-600">Doctores Socios</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">10k+</div>
              <div className="text-slate-600">Casos de éxito</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-slate-600">Años de Experiencia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}