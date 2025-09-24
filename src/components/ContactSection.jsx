import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send
} from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
           Ponte en <span className="text-primary">Contacto con nosotros</span>
          </h2>
          <p className="text-lg text-slate-600">
            “¿Listo para llevar tu atención ortopédica al siguiente nivel? Ponte en contacto con nuestro equipo y accede a soluciones personalizadas junto con el asesoramiento de especialistas.”
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Cards */}
            <Card className="bg-white border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">visítanos</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Mitre 823<br />
                      San Luis, Argentina<br />
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Llámanos</h4>
                    <p className="text-slate-600 text-sm">
                      Cel: (555) 123-4567<br />
                      Emergencia: (555) 123-4568<br />
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Envíenos un correo electrónico</h4>
                    <p className="text-slate-600 text-sm">
                      ortopediasion@yahoo.com.ar<br />
                      zionortopediasl@gmail.com<br />
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Horario comercial</h4>
                    <p className="text-slate-600 text-sm">
                      Lunes - Viernes: 8:00 - 20:00 <br />
                      Sabados: 9:30 - 13:30 | 16:00 - 20:00<br />
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900">
                  Envíanos un mensaje
                </CardTitle>
                <p className="text-slate-600">
                  Complete el siguiente formulario y nos comunicaremos con usted dentro de 24 horas.
                </p>
              </CardHeader>
              <CardContent className="p-6">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Nombre *
                      </label>
                      <Input 
                        placeholder="Ingrese su nombre"
                        className="bg-slate-50 border-slate-200 focus:border-primary focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Apellido *
                      </label>
                      <Input 
                        placeholder="Introduce tu apellido"
                        className="bg-slate-50 border-slate-200 focus:border-primary focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Email *
                      </label>
                      <Input 
                        type="email"
                        placeholder="Introduce tu correo electrónico"
                        className="bg-slate-50 border-slate-200 focus:border-primary focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">
                        Numero de telefono
                      </label>
                      <Input 
                        type="tel"
                        placeholder="Introduce tu número de teléfono"
                        className="bg-slate-50 border-slate-200 focus:border-primary focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">
                      Organizacion / Hospital
                    </label>
                    <Input 
                      placeholder="Ingrese el nombre de su organización"
                      className="bg-slate-50 border-slate-200 focus:border-primary focus:ring-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">
                      Mensaje *
                    </label>
                    <Textarea 
                      placeholder="Cuéntanos tus necesidades, dudas o cómo podemos ayudarte..."
                      rows={5}
                      className="bg-slate-50 border-slate-200 focus:border-primary focus:ring-primary resize-none"
                    />
                  </div>

                  

                  <Button className="w-full group">
                    <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                    Enviar Mensaje
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <Card className="bg-white border-0 shadow-sm overflow-hidden">
            <div className="h-80 bg-slate-100 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-slate-600 mb-2">
                  Interactive Map
                </h4>
                <p className="text-slate-500">
                  Visit us at our convenient location in Healthcare City
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}