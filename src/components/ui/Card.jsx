import React from 'react';

const Card = ({ children, className = '', hover = true, shine = false }) => {
  const hoverClass = hover ? 'hover-scale' : '';
  const shineClass = shine ? 'card-shine' : '';

  return (
    <div className={`bg-white rounded-2xl shadow-lg ${hoverClass} ${shineClass} ${className}`}>
      {children}
    </div>
  );
};

export default Card;