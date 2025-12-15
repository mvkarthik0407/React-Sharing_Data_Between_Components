import React from 'react';
import './ResultDisplay.css';

function ResultDisplay({ celsius, fahrenheit }) {
  const isValidCelsius = celsius !== '' && !isNaN(celsius);
  const isValidFahrenheit = fahrenheit !== '' && !isNaN(fahrenheit);

  return (
    <div className="result-display">
      <h2>Conversion Results</h2>
      <div className="results-grid">
        <div className="result-card celsius-card">
          <div className="result-icon">🌡️</div>
          <div className="result-value">
            {isValidCelsius ? parseFloat(celsius).toFixed(2) : '--'}
          </div>
          <div className="result-label">Celsius (°C)</div>
        </div>
        <div className="conversion-arrow">⇄</div>
        <div className="result-card fahrenheit-card">
          <div className="result-icon">🌡️</div>
          <div className="result-value">
            {isValidFahrenheit ? parseFloat(fahrenheit).toFixed(2) : '--'}
          </div>
          <div className="result-label">Fahrenheit (°F)</div>
        </div>
      </div>
      {isValidCelsius && isValidFahrenheit && (
        <div className="info-box">
          <p>✨ Temperature conversion complete!</p>
          <p className="formula">
            Formula: °F = (°C × 9/5) + 32 | °C = (°F - 32) × 5/9
          </p>
        </div>
      )}
    </div>
  );
}

export default ResultDisplay;
