import React from 'react';

interface CalculatorDisplayProps {
  history: string;
  value: string;
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({ history, value }) => {
  const formatNumber = (num: string): string => {
    if (num === 'Error') return num;
    
    const parsed = parseFloat(num);
    if (isNaN(parsed)) return num;
    
    // Use scientific notation for very large or small numbers
    if (Math.abs(parsed) >= 1e10 || (Math.abs(parsed) < 1e-6 && parsed !== 0)) {
      return parsed.toExponential(4);
    }
    
    // Add commas for large numbers
    const parts = num.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };

  return (
    <div className="bg-gray-800 rounded-xl p-4 mb-4 min-h-24 flex flex-col justify-end">
      <div className="text-gray-400 text-right text-sm font-mono h-6 overflow-hidden">
        {history}
      </div>
      <div className="text-white text-right text-3xl font-mono overflow-x-auto">
        {formatNumber(value)}
      </div>
    </div>
  );
};