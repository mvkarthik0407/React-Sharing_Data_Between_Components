import React, { useState } from 'react';
import TemperatureInput from './TemperatureInput';
import ResultDisplay from './ResultDisplay';
import './App.css';

// Conversion functions
function toCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5 / 9;
}

function toFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

function App() {
  // Lifted state - stored in parent component
  const [temperature, setTemperature] = useState('');
  const [scale, setScale] = useState('c'); // 'c' for Celsius, 'f' for Fahrenheit

  // Handler for Celsius input
  const handleCelsiusChange = (value) => {
    setTemperature(value);
    setScale('c');
  };

  // Handler for Fahrenheit input
  const handleFahrenheitChange = (value) => {
    setTemperature(value);
    setScale('f');
  };

  // Calculate both temperatures based on current scale
  const celsius = scale === 'f' && temperature !== '' 
    ? toCelsius(parseFloat(temperature)) 
    : temperature;
  
  const fahrenheit = scale === 'c' && temperature !== '' 
    ? toFahrenheit(parseFloat(temperature)) 
    : temperature;

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>🌡️ Temperature Converter</h1>
          <p className="subtitle">React Props & Lifting State Up Demo</p>
        </header>

        <div className="content">
          <div className="inputs-section">
            {/* Child Component 1: Celsius Input */}
            <TemperatureInput
              scale="c"
              temperature={celsius}
              onTemperatureChange={handleCelsiusChange}
            />

            {/* Child Component 2: Fahrenheit Input */}
            <TemperatureInput
              scale="f"
              temperature={fahrenheit}
              onTemperatureChange={handleFahrenheitChange}
            />
          </div>

          {/* Child Component 3: Display Results */}
          <ResultDisplay
            celsius={celsius}
            fahrenheit={fahrenheit}
          />
        </div>

        <footer className="app-footer">
          <p>💡 State is lifted up to the App component</p>
          <p>📊 Data flows down through props</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
