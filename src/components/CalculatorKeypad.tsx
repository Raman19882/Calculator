import React from 'react';
import { CalculatorButton } from './CalculatorButton';
import { X, Minus, Plus, ArrowRight } from 'lucide-react';

interface CalculatorKeypadProps {
  onButtonClick: (value: string) => void;
}

export const CalculatorKeypad: React.FC<CalculatorKeypadProps> = ({ onButtonClick }) => {
  const buttons = [
    // Row 1
    ['C', 'CE', '(', ')', '%', '÷'],
    // Row 2
    ['7', '8', '9', '×', 'x²', '√x'],
    // Row 3
    ['4', '5', '6', '−', 'x³', '∛x'],
    // Row 4
    ['1', '2', '3', '+', 'x^y', 'ln'],
    // Row 5
    ['0', '.', '±', '=', 'eˣ', 'log'],
    // Row 6
    ['sin', 'cos', 'tan', 'asin', 'acos', 'atan'],
  ];

  const getVariant = (btn: string): 'number' | 'operation' | 'function' | 'control' => {
    if (['C', 'CE'].includes(btn)) return 'control';
    if (['÷', '×', '−', '+', '='].includes(btn)) return 'operation';
    if (['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', 'x²', 'x³', 'x^y', '√x', '∛x', 'eˣ', '%', '(', ')'].includes(btn)) return 'function';
    return 'number';
  };

  const renderButtonContent = (btn: string) => {
    if (btn === '√x') return <span>√x</span>;
    if (btn === 'π') return <span>π</span>;
    if (btn === '×') return <X size={18} />;
    if (btn === '−') return <Minus size={18} />;
    if (btn === '+') return <Plus size={18} />;
    if (btn === '÷') return <span>÷</span>;
    if (btn === '=') return <ArrowRight size={18} />;
    if (btn === 'x²') return <span>x²</span>;
    if (btn === 'x³') return <span>x³</span>;
    if (btn === 'x^y') return <span>x<sup>y</sup></span>;
    if (btn === '∛x') return <span>∛x</span>;
    if (btn === 'eˣ') return <span>e<sup>x</sup></span>;
    return btn;
  };

  return (
    <div className="grid grid-cols-6 gap-2">
      {buttons.flat().map((btn, index) => (
        <CalculatorButton
          key={index}
          variant={getVariant(btn)}
          onClick={() => onButtonClick(btn)}
        >
          {renderButtonContent(btn)}
        </CalculatorButton>
      ))}
    </div>
  );
};