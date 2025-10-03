import React from 'react';
import { Leaf } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS } from '../../utils/constants';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-primary-green text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-primary-lime" />
              <span className="text-xl font-bold">ECORECIMAX</span>
            </div>
            <p className="text-sm opacity-80">
              Transformando residuos en recursos sostenibles desde 2011
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-primary-lime">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              {NAV_ITEMS.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <button 
                    onClick={() => scrollToSection(item.id)}
                    className="hover:text-primary-lime transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-primary-lime">Servicios</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Material Ferroso</li>
              <li>Material No Ferroso</li>
              <li>Reciclaje Electrónico</li>
              <li>Materiales Especializados</li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-primary-lime">Contacto</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>📱 {CONTACT_INFO.phone}</li>
              <li>📧 {CONTACT_INFO.email}</li>
              <li>📍 {CONTACT_INFO.location}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 text-center text-sm opacity-80">
          <p>
            © 2024 Ecorecimax. Todos los derechos reservados. | 
            Diseñado con 💚 para un Ecuador más sostenible
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;