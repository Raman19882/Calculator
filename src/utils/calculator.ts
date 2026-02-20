export const evaluateExpression = (expression: string): string => {
  try {
    // Define allowed tokens
    const allowedTokens = /^[\d+\-*/().\s%eπsincoqrtlgy]+$|^[\d+\-*/().\s%eπsincoqrtlgy]+$/;
    
    if (!allowedTokens.test(expression) && expression !== '') {
      return 'Error';
    }

    // Replace mathematical symbols with JavaScript equivalents
    let sanitized = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, 'Math.PI')
      .replace(/\be\b/g, 'Math.E')
      .replace(/x²/g, '**2')
      .replace(/x³/g, '**3')
      .replace(/x\^y/g, '**')
      .replace(/√x/g, 'Math.sqrt')
      .replace(/∛x/g, 'Math.cbrt')
      .replace(/eˣ/g, 'Math.exp')
      .replace(/%/g, '/100')
      .replace(/sin/g, 'Math.sin')
      .replace(/cos/g, 'Math.cos')
      .replace(/tan/g, 'Math.tan')
      .replace(/asin/g, 'Math.asin')
      .replace(/acos/g, 'Math.acos')
      .replace(/atan/g, 'Math.atan')
      .replace(/log/g, 'Math.log10')
      .replace(/ln/g, 'Math.log');

    // Handle function calls without explicit multiplication
    sanitized = sanitized.replace(/(\d)(Math\.[a-z]+)/g, '$1*$2');
    sanitized = sanitized.replace(/(\))(Math\.[a-z]+)/g, '$1*$2');
    sanitized = sanitized.replace(/(\d)(\()/g, '$1*$2');

    if (sanitized.trim() === '') return '0';

    // Safe evaluation using Function constructor
    const result = new Function('return ' + sanitized)();
    
    if (!isFinite(result) || isNaN(result)) {
      return 'Error';
    }

    // Format the result
    if (Number.isInteger(result)) {
      return result.toString();
    }
    
    // Round to avoid floating point precision issues
    const rounded = parseFloat(result.toPrecision(12));
    return rounded.toString();
  } catch (error) {
    return 'Error';
  }
};

export const appendToExpression = (current: string, value: string): string => {
  // Handle special cases
  if (value === 'π' || value === 'e') {
    const lastChar = current.slice(-1);
    if (current === '' || /[\d)]/.test(lastChar)) {
      return current + '*' + value;
    }
    return current + value;
  }

  // Handle functions that need parentheses
  const functions = ['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', '√x', '∛x', 'eˣ'];
  if (functions.includes(value)) {
    const lastChar = current.slice(-1);
    if (current === '' || /[\d)]/.test(lastChar)) {
      return current + '*' + value + '(';
    }
    return current + value + '(';
  }

  // Handle power operations
  if (value === 'x²' || value === 'x³') {
    return current + value;
  }

  if (value === 'x^y') {
    return current + '**';
  }

  // Handle operators
  const operators = ['+', '−', '×', '÷'];
  if (operators.includes(value)) {
    if (current === '' || current === 'Error') return current;
    const lastChar = current.slice(-1);
    if (operators.includes(lastChar)) {
      return current.slice(0, -1) + value;
    }
    return current + value;
  }

  // Handle percentage
  if (value === '%') {
    if (current === '' || current === 'Error') return current;
    return current + '%';
  }

  // Handle parentheses
  if (value === '(') {
    const lastChar = current.slice(-1);
    if (current === '' || /[\d)]/.test(lastChar)) {
      return current + '*(';
    }
    return current + '(';
  }

  if (value === ')') {
    const openParens = (current.match(/\(/g) || []).length;
    const closeParens = (current.match(/\)/g) || []).length;
    if (openParens > closeParens) {
      return current + ')';
    }
    return current;
  }

  // Default: append the value
  if (current === 'Error') return value;
  return current + value;
};