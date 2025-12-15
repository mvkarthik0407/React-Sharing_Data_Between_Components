import React from 'react';
import './TemperatureInput.css';

const scaleNames = {
  c: 'Celsius',
  f: 'Fahrenheit'
};

function TemperatureInput({ scale, temperature, onTemperatureChange }) {
  const handleChange = (e) => {
    onTemperatureChange(e.target.value);
  };

  return (
    <div className="temperature-input">
      <label htmlFor={`temp-${scale}`}>
        Enter temperature in {scaleNames[scale]}:
      </label>
      <div className="input-wrapper">
        <input
          id={`temp-${scale}`}
          type="number"
          value={temperature}
          onChange={handleChange}
          placeholder={`Enter ${scaleNames[scale]}`}
        />
        <span className="unit">°{scale.toUpperCase()}</span>
      </div>
    </div>
  );
}

export default TemperatureInput;
