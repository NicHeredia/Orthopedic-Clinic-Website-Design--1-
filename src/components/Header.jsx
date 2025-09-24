import { Button } from "./ui/button";
import { Menu, Phone } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <div className="w-6 h-6 bg-white rounded-sm"></div>
          </div>
          <span className="text-xl text-primary font-semibold">Zion Cirugia | Implantes </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#about" className="hover:text-primary transition-colors">Nosotros</a>
          <a href="#services" className="hover:text-primary transition-colors">Servicios</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Testimonios</a>
          <a href="#partners" className="hover:text-primary transition-colors">Instituciones</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contacto</a>
        </nav>

        {/* Contact Button & Mobile Menu */}
        <div className="flex items-center space-x-4">
          <Button className="hidden sm:flex items-center space-x-2">
            <Phone className="w-4 h-4" />
            <span>Contáctanos</span>
          </Button>
          
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <a href="#about" className="hover:text-primary transition-colors">Nosotros</a>
            <a href="#services" className="hover:text-primary transition-colors">Servicios</a>
            <a href="#testimonials" className="hover:text-primary transition-colors">Testimonios</a>
            <a href="#partners" className="hover:text-primary transition-colors">Partners</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contacto</a>
            <Button className="w-full">Contáctanos</Button>
          </nav>
        </div>
      )}
    </header>
  );
}