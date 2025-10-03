import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../../utils/constants';
import Button from '../ui/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    materialType: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar el formulario
    console.log('Form submitted:', formData);
    alert('Gracias por tu mensaje. Te contactaremos pronto.');
  };

  const contactItems = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'WhatsApp / Teléfono',
      info: CONTACT_INFO.phone,
      link: CONTACT_INFO.whatsapp,
      color: '#25D366',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      info: CONTACT_INFO.email,
      link: `mailto:${CONTACT_INFO.email}`,
      color: '#04749C',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Ubicación',
      info: CONTACT_INFO.location,
      color: '#b7cc18',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Horario',
      info: `${CONTACT_INFO.schedule.weekdays}\n${CONTACT_INFO.schedule.saturday}`,
      color: '#fcae11',
    },
  ];

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          Vende Tu Material, Protege el Planeta
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Contáctanos hoy y recibe la mejor cotización del mercado
        </p>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            {contactItems.map((item, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all"
              >
                <div 
                  className="p-3 rounded-lg flex-shrink-0"
                  style={{ 
                    backgroundColor: `${item.color}20`, 
                    color: item.color 
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-lg text-primary-green mb-1">
                    {item.title}
                  </h4>
                  {item.link ? (
                    <a 
                      href={item.link}
                      className="text-gray-700 hover:text-primary-lime font-semibold whitespace-pre-line"
                      target={item.link.startsWith('http') ? '_blank' : undefined}
                      rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {item.info}
                    </a>
                  ) : (
                    <p className="text-gray-700 whitespace-pre-line">{item.info}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-primary-green">
              Solicita una Cotización
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-lime outline-none transition-colors"
                  placeholder="Tu nombre"
                />
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-lime outline-none transition-colors"
                  placeholder="tu@email.com"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-lime outline-none transition-colors"
                  placeholder="+593 999 999 999"
                />
              </div>

              {/* Material Type Select */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Tipo de Material *
                </label>
                <select
                  name="materialType"
                  value={formData.materialType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-lime outline-none transition-colors"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="ferroso">Material Ferroso</option>
                  <option value="no-ferroso">Material No Ferroso</option>
                  <option value="electronico">Reciclaje Electrónico</option>
                  <option value="especializado">Materiales Especializados</option>
                </select>
              </div>

              {/* Message Field */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Mensaje
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary-lime outline-none transition-colors resize-none"
                  placeholder="Cuéntanos más sobre el material que deseas vender..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                className="w-full"
              >
                Enviar Solicitud
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;