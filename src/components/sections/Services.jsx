import React from 'react';
import Card from '../ui/Card';
import { SERVICES } from '../../utils/constants';

const Services = () => {
  return (
    <section id="servicios" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          Materiales que Compramos
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
          Ofrecemos soluciones completas para todo tipo de materiales reciclables
        </p>
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <Card
              key={index}
              className={`p-6 ${service.featured ? 'ring-4 ring-primary-orange ring-opacity-50' : ''}`}
              hover={true}
              shine={true}
            >
              {/* Featured Badge */}
              {service.featured && (
                <div className="bg-primary-orange text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                  ⭐ NUEVO SERVICIO
                </div>
              )}
              
              {/* Icon */}
              <div className="text-5xl mb-4">{service.icon}</div>
              
              {/* Title */}
              <h3 
                className="text-xl font-bold mb-4"
                style={{ color: service.color }}
              >
                {service.title}
              </h3>
              
              {/* Items List */}
              <ul className="space-y-2">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-700">
                    <span className="text-primary-lime font-bold mt-1">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;