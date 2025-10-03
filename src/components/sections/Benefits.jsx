import React from 'react';
import { Award, Leaf, TrendingUp, Shield, Users, Zap } from 'lucide-react';
import Card from '../ui/Card';
import { BENEFITS } from '../../utils/constants';

const Benefits = () => {
  const icons = [Award, Leaf, TrendingUp, Shield, Users, Zap];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          ¿Por Qué Elegir Ecorecimax?
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
          Somos la opción más confiable y profesional para tu reciclaje
        </p>
        
        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => {
            const Icon = icons[index];
            return (
              <Card
                key={index}
                className="p-8"
                hover={true}
                shine={true}
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md"
                  style={{ 
                    backgroundColor: `${benefit.color}20`, 
                    color: benefit.color 
                  }}
                >
                  <Icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-primary-green">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;