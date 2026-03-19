import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Calculator() {
  // State 1: First binary number
  const [num1, setNum1] = useState('');
  
  // State 2: Second binary number
  const [num2, setNum2] = useState('');
  
  // State 3: Selected operation (+, -, ×, ÷)
  const [operation, setOperation] = useState('+');
  
  // State 4: Result in decimal
  const [resultDecimal, setResultDecimal] = useState('');
  
  // State 5: Result in binary
  const [resultBinary, setResultBinary] = useState('');
  
  // State 6: Error messages
  const [error, setError] = useState('');

  // Function to perform calculation
  const calculate = () => {
    // Handle empty inputs
    if (!num1 || !num2) {
      setResultDecimal('');
      setResultBinary('');
      setError('');
      return;
    }

    try {
      // Validate binary inputs (only 0s and 1s)
      if (!/^[01]+$/.test(num1)) {
        throw new Error('First number must be binary (0s and 1s only)!');
      }
      if (!/^[01]+$/.test(num2)) {
        throw new Error('Second number must be binary (0s and 1s only)!');
      }

      // Convert binary strings to decimal integers
      const decimal1 = parseInt(num1, 2);
      const decimal2 = parseInt(num2, 2);

      let result = 0;

      // Perform operation
      switch (operation) {
        case '+':
          result = decimal1 + decimal2;
          break;
        case '-':
          result = decimal1 - decimal2;
          break;
        case '×':
          result = decimal1 * decimal2;
          break;
        case '÷':
          if (decimal2 === 0) {
            throw new Error('Cannot divide by zero!');
          }
          result = Math.floor(decimal1 / decimal2); // Integer division
          break;
        default:
          result = 0;
      }

      // Convert result back to binary
      // Handle negative results (binary representation is complex, so show N/A)
      if (result < 0) {
        setResultBinary('N/A (Negative)');
      } else {
        setResultBinary(result.toString(2));
      }

      setResultDecimal(result.toString());
      setError('');
    } catch (err) {
      setError(err.message);
      setResultDecimal('');
      setResultBinary('');
    }
  };

  // useEffect: Run calculate() whenever inputs or operation change
  useEffect(() => {
    calculate();
  }, [num1, num2, operation]);

  // Helper function to clear all fields
  const clearAll = () => {
    setNum1('');
    setNum2('');
    setOperation('+');
    setResultDecimal('');
    setResultBinary('');
    setError('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="back-btn">← Back</Link>
        <h1>🧮 Binary Calculator</h1>
      </header>

      <main className="app-main">
        <div className="tool-container">
          {/* First Input */}
          <div className="form-group">
            <label>First Binary Number:</label>
            <input
              type="text"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              placeholder="e.g., 1010"
              className="tool-input"
            />
          </div>

          {/* Operation Buttons */}
          <div className="form-group">
            <label>Operation:</label>
            <div className="operation-buttons">
              <button
                className={`op-btn ${operation === '+' ? 'active' : ''}`}
                onClick={() => setOperation('+')}
              >
                +
              </button>
              <button
                className={`op-btn ${operation === '-' ? 'active' : ''}`}
                onClick={() => setOperation('-')}
              >
                −
              </button>
              <button
                className={`op-btn ${operation === '×' ? 'active' : ''}`}
                onClick={() => setOperation('×')}
              >
                ×
              </button>
              <button
                className={`op-btn ${operation === '÷' ? 'active' : ''}`}
                onClick={() => setOperation('÷')}
              >
                ÷
              </button>
            </div>
          </div>

          {/* Second Input */}
          <div className="form-group">
            <label>Second Binary Number:</label>
            <input
              type="text"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              placeholder="e.g., 0011"
              className="tool-input"
            />
          </div>

          {/* Clear Button */}
          <button className="clear-btn" onClick={clearAll}>
            🗑️ Clear All
          </button>

          {/* Error Message */}
          {error && <div className="error-message">⚠️ {error}</div>}

          {/* Result Display */}
          <div className="result-box">
            <label>Result (Decimal):</label>
            <div className="result-value">{resultDecimal || '---'}</div>
            
            <label style={{ marginTop: '15px' }}>Result (Binary):</label>
            <div className="result-value">{resultBinary || '---'}</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Calculator;