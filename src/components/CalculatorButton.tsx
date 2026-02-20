import React from 'react';

interface CalculatorButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant: 'number' | 'operation' | 'function' | 'control';
  className?: string;
}

export const CalculatorButton: React.FC<CalculatorButtonProps> = ({
  children,
  onClick,
  variant,
  className = '',
}) => {
  const baseStyles = 'rounded-lg text-lg font-medium h-12 w-12 flex items-center justify-center transition-colors';
  
  const variantStyles = {
    number: 'bg-gray-700 hover:bg-gray-600 text-white',
    operation: 'bg-blue-600 hover:bg-blue-500 text-white',
    function: 'bg-purple-600 hover:bg-purple-500 text-white',
    control: 'bg-red-600 hover:bg-red-500 text-white',
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};