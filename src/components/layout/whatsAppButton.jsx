import React from 'react';
import { Phone } from 'lucide-react';
import { CONTACT_INFO } from '../../utils/constants';

const WhatsAppButton = () => {
  return (
    <a
      href={CONTACT_INFO.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50 animate-float"
      aria-label="Contactar por WhatsApp"
    >
      <Phone className="w-8 h-8 text-white" />
    </a>
  );
};

export default WhatsAppButton;