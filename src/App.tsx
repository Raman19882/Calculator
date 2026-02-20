import React, { useState, useEffect } from 'react';
import { CalculatorDisplay } from './components/CalculatorDisplay';
import { CalculatorKeypad } from './components/CalculatorKeypad';
import { evaluateExpression, appendToExpression } from './utils/calculator';

function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [history, setHistory] = useState('');
  const [expression, setExpression] = useState('');
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      event.preventDefault();
      
      const key = event.key;
      
      // Numbers and decimal
      if (/[\d.]/.test(key)) {
        handleButtonClick(key);
      }
      // Operators
      else if (key === '+') handleButtonClick('+');
      else if (key === '-') handleButtonClick('−');
      else if (key === '*') handleButtonClick('×');
      else if (key === '/') handleButtonClick('÷');
      // Enter for equals
      else if (key === 'Enter') handleButtonClick('=');
      // Escape for clear
      else if (key === 'Escape') handleButtonClick('C');
      // Backspace
      else if (key === 'Backspace') handleBackspace();
      // Parentheses
      else if (key === '(') handleButtonClick('(');
      else if (key === ')') handleButtonClick(')');
      // Percentage
      else if (key === '%') handleButtonClick('%');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [displayValue, expression, waitingForOperand]);

  const handleBackspace = () => {
    if (waitingForOperand) {
      setDisplayValue('0');
      setWaitingForOperand(false);
      return;
    }
    
    if (displayValue.length === 1 || displayValue === 'Error') {
      setDisplayValue('0');
    } else {
      setDisplayValue(displayValue.slice(0, -1));
    }
  };

  const handleButtonClick = (value: string) => {
    switch (value) {
      case 'C':
        setDisplayValue('0');
        setHistory('');
        setExpression('');
        setWaitingForOperand(false);
        break;

      case 'CE':
        setDisplayValue('0');
        setWaitingForOperand(false);
        break;

      case '=':
        if (expression === '') {
          setHistory(displayValue + ' =');
          const result = evaluateExpression(displayValue);
          setDisplayValue(result);
          setExpression('');
        } else {
          const fullExpression = expression + displayValue;
          setHistory(fullExpression + ' =');
          const result = evaluateExpression(fullExpression);
          setDisplayValue(result);
          setExpression('');
        }
        setWaitingForOperand(true);
        break;

      case '±':
        if (displayValue !== '0' && displayValue !== 'Error') {
          setDisplayValue(displayValue.startsWith('-') 
            ? displayValue.slice(1) 
            : '-' + displayValue
          );
        }
        break;

      case '+':
      case '−':
      case '×':
      case '÷':
        setExpression(expression + displayValue + value);
        setHistory(expression + displayValue + value);
        setDisplayValue('0');
        setWaitingForOperand(false);
        break;

      case 'sin':
      case 'cos':
      case 'tan':
      case 'asin':
      case 'acos':
      case 'atan':
      case 'log':
      case 'ln':
      case '√x':
      case '∛x':
      case 'eˣ':
        setExpression(expression + value + '(');
        setHistory(expression + value + '(');
        setDisplayValue('0');
        setWaitingForOperand(false);
        break;

      case 'x²':
      case 'x³':
        setExpression(expression + displayValue + value);
        setHistory(expression + displayValue + value);
        const powerResult = evaluateExpression(expression + displayValue + value);
        setDisplayValue(powerResult);
        setExpression('');
        setWaitingForOperand(true);
        break;

      case 'x^y':
        setExpression(expression + displayValue + '**');
        setHistory(expression + displayValue + '^');
        setDisplayValue('0');
        setWaitingForOperand(false);
        break;

      case '%':
        const percentResult = evaluateExpression(displayValue + '/100');
        setDisplayValue(percentResult);
        break;

      case '(':
      case ')':
        if (waitingForOperand) {
          setExpression(value);
          setHistory(value);
          setDisplayValue('0');
          setWaitingForOperand(false);
        } else {
          setExpression(expression + value);
          setHistory(expression + value);
        }
        break;

      case 'π':
        setDisplayValue('π');
        break;

      case 'e':
        setDisplayValue('e');
        break;

      default:
        // Numbers and decimal point
        if (waitingForOperand) {
          setDisplayValue(value);
          setExpression('');
          setHistory('');
          setWaitingForOperand(false);
        } else {
          if (value === '.' && displayValue.includes('.')) {
            return;
          }
          if (displayValue === '0' && value !== '.') {
            setDisplayValue(value);
          } else {
            setDisplayValue(displayValue + value);
          }
        }
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
          <h1 className="text-white text-2xl font-bold mb-4 text-center">SciCalc</h1>
          
          <CalculatorDisplay 
            history={history} 
            value={displayValue} 
          />
          
          <CalculatorKeypad onButtonClick={handleButtonClick} />
        </div>
        
        <p className="text-gray-500 text-xs text-center mt-4">
          Keyboard: 0-9, +, -, *, /, Enter, Backspace, Escape, (, ), %
        </p>
      </div>
    </div>
  );
}

export default App;