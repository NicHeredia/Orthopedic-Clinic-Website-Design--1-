import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Instagram
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-sm"></div>
              </div>
              <span className="text-xl font-semibold">OrthoCare</span>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Providing comprehensive orthopedic solutions and surgical assistance 
              to healthcare professionals for over 15 years.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Knee Surgery</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Spine Surgery</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Hip Surgery</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Sports Medicine</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Hand & Wrist</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Trauma Surgery</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Products</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Braces & Supports</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Compression Wear</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Mobility Aids</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Immobilizers</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Walking Aids</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors">Custom Solutions</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-slate-300">
                  <p>123 Medical Plaza Drive</p>
                  <p>Suite 250</p>
                  <p>Healthcare City, HC 12345</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-slate-300">
                  <p>(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="text-slate-300">
                  <p>info@orthocare.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-slate-300">
                  <p>Mon - Fri: 8:00 AM - 6:00 PM</p>
                  <p>Sat: 9:00 AM - 4:00 PM</p>
                  <p>Sun: Emergency Only</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 text-slate-400 text-sm">
              <p>&copy; 2024 OrthoCare. All rights reserved.</p>
              <div className="flex space-x-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 text-slate-400 text-sm">
              <p>Licensed Medical Device Distributor | FDA Approved</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}