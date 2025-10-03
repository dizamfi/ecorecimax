import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  icon,
  ...props 
}) => {
  const baseClasses = 'px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-primary-lime text-primary-green hover:bg-primary-orange shadow-lg hover:shadow-xl hover:scale-105',
    secondary: 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-green',
    outline: 'bg-white text-primary-green border-2 border-primary-lime hover:bg-primary-lime',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {icon && icon}
    </button>
  );
};

export default Button;