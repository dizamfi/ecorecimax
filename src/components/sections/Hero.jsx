import React from 'react';
import { ChevronRight } from 'lucide-react';
import Button from '../ui/Button';

const Hero = () => {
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
    <section id="inicio" className="pt-24 pb-20 gradient-green relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center text-white py-16 animate-fadeInUp">
          {/* Badge */}
          <div className="inline-block mb-6 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
            🏆 Más de 13 años liderando el reciclaje en Ecuador
          </div>
          
          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow leading-tight">
            Somos Tu Socio Estratégico<br />en Reciclaje
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto opacity-95 leading-relaxed">
            Compramos y gestionamos de manera responsable materiales ferrosos, 
            no ferrosos y residuos electrónicos en Guayaquil y todo Ecuador.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              onClick={() => scrollToSection('contacto')}
              icon={<ChevronRight size={20} />}
            >
              Cotiza Tu Material
            </Button>
            <Button
              variant="secondary"
              onClick={() => scrollToSection('servicios')}
            >
              Conoce Nuestros Servicios
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;