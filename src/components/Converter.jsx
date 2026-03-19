import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Converter() {
  // State 1: Store the input value
  const [inputValue, setInputValue] = useState('');
  
  // State 2: Store the conversion type
  const [conversionType, setConversionType] = useState('binary-to-decimal');
  
  // State 3: Store the result
  const [result, setResult] = useState('');
  
  // State 4: Store error messages
  const [error, setError] = useState('');

  // Function to perform conversion
  const convert = () => {
    const value = inputValue.trim();
    
    // Handle empty input
    if (!value) {
      setResult('');
      setError('');
      return;
    }

    try {
      if (conversionType === 'binary-to-decimal') {
        // Validate binary (only 0s and 1s)
        if (!/^[01]+$/.test(value)) {
          throw new Error('Invalid binary number! Use only 0 and 1.');
        }
        setResult(parseInt(value, 2).toString());
      } 
      else if (conversionType === 'decimal-to-binary') {
        // Validate decimal (only numbers)
        if (!/^\d+$/.test(value)) {
          throw new Error('Invalid decimal number! Use only 0-9.');
        }
        setResult(parseInt(value, 10).toString(2));
      }
      else if (conversionType === 'binary-to-hex') {
        if (!/^[01]+$/.test(value)) {
          throw new Error('Invalid binary number! Use only 0 and 1.');
        }
        setResult(parseInt(value, 2).toString(16).toUpperCase());
      }
      else if (conversionType === 'hex-to-binary') {
        if (!/^[0-9A-Fa-f]+$/.test(value)) {
          throw new Error('Invalid hexadecimal number! Use 0-9 and A-F.');
        }
        setResult(parseInt(value, 16).toString(2));
      }
      setError('');
    } catch (err) {
      setError(err.message);
      setResult('');
    }
  };

  // useEffect: Run convert() whenever inputValue or conversionType changes
  useEffect(() => {
    convert();
  }, [inputValue, conversionType]);

  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="back-btn">← Back</Link>
        <h1>🔢 Binary Converter</h1>
      </header>

      <main className="app-main">
        <div className="tool-container">
          {/* Input Field */}
          <div className="form-group">
            <label>Enter Number:</label>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g., 1010"
              className="tool-input"
            />
          </div>

          {/* Conversion Type Dropdown */}
          <div className="form-group">
            <label>Convert:</label>
            <select
              value={conversionType}
              onChange={(e) => setConversionType(e.target.value)}
              className="tool-select"
            >
              <option value="binary-to-decimal">Binary → Decimal</option>
              <option value="decimal-to-binary">Decimal → Binary</option>
              <option value="binary-to-hex">Binary → Hexadecimal</option>
              <option value="hex-to-binary">Hexadecimal → Binary</option>
            </select>
          </div>

          {/* Error Message */}
          {error && <div className="error-message">⚠️ {error}</div>}

          {/* Result Display */}
          <div className="result-box">
            <label>Result:</label>
            <div className="result-value">{result || '---'}</div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Converter;