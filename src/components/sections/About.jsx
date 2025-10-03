import React from 'react';
import { COMPANY_VALUES } from '../../utils/constants';

const About = () => {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="animate-slideInLeft">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary-green">
              Más de una Década<br />Reciclando en Ecuador
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Ecorecimax nació en Guayaquil con la misión de ofrecer una solución 
              profesional y confiable para el reciclaje de metales. A lo largo de 
              más de 13 años, hemos crecido gracias a la confianza de nuestros 
              clientes, adaptándonos constantemente a las necesidades del mercado 
              y del planeta.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Hoy, damos un paso más allá, incorporando el reciclaje de residuos 
              electrónicos para ofrecer una{' '}
              <span className="font-bold text-primary-lime">
                solución integral y responsable
              </span>{' '}
              que marca la diferencia.
            </p>
          </div>
          
          {/* Right Column - Values */}
          <div className="space-y-6 animate-slideInRight">
            {COMPANY_VALUES.map((value, index) => (
              <div 
                key={index}
                className="flex gap-4 p-6 bg-gray-50 rounded-xl border-l-4 border-primary-lime hover:shadow-lg transition-all"
              >
                <div className="text-4xl">{value.emoji}</div>
                <div>
                  <h4 className="font-bold text-lg text-primary-green mb-2">
                    {value.title}
                  </h4>
                  <p className="text-gray-700">{value.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;