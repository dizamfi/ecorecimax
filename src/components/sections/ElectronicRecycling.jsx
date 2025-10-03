import React from 'react';
import { RECYCLING_PROCESS } from '../../utils/constants';

const ElectronicRecycling = () => {
  return (
    <section id="reciclaje-electronico" className="py-20 gradient-green text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-20 w-64 h-64 bg-white rounded-full blur-3xl animate-float"></div>
        <div 
          className="absolute bottom-10 left-20 w-48 h-48 bg-white rounded-full blur-3xl animate-float" 
          style={{ animationDelay: '1s' }}
        ></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Reciclaje Electrónico Responsable
          </h2>
          <p className="text-xl max-w-3xl mx-auto opacity-95 leading-relaxed mb-4">
            Los residuos electrónicos (RAEE) son una de las fuentes de contaminación 
            de más rápido crecimiento. En Ecorecimax nos especializamos en su 
            desmantelamiento seguro, recuperando materiales valiosos y protegiendo 
            el medio ambiente.
          </p>
          <p className="text-2xl font-bold text-primary-orange">
            💰 Tu basura electrónica tiene valor y nosotros te lo compramos
          </p>
        </div>

        {/* Process Section */}
        <h3 className="text-3xl font-bold text-center mb-10">
          Nuestro Proceso Profesional
        </h3>
        
        <div className="grid md:grid-cols-5 gap-6">
          {RECYCLING_PROCESS.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-20 h-20 bg-primary-orange rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4 shadow-lg">
                {step.num}
              </div>
              <h4 className="font-bold text-lg mb-2">{step.title}</h4>
              <p className="text-sm opacity-90">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ElectronicRecycling;