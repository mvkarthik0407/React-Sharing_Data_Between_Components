# React - Sharing Data Between Components

This project demonstrates **Props** and **Lifting State Up** patterns in React through a Temperature Converter application.

## Features

- **Temperature Converter**: Convert between Celsius and Fahrenheit
- **State Lifting**: Parent component manages shared state
- **Props**: Data flows from parent to child components
- **Two-way Binding**: Changes in either input update both displays

## Components

### 1. TemperatureInput
- Receives temperature value and scale (Celsius/Fahrenheit) as props
- Accepts user input
- Calls parent's onChange handler to lift state up

### 2. ResultDisplay
- Receives converted temperature as props
- Displays the conversion result with appropriate formatting

### 3. App (Parent Component)
- Manages the shared state (temperature and scale)
- Handles conversion logic
- Passes data down to child components via props

## Concepts Demonstrated

- **Props**: Passing data from parent to child components
- **Lifting State Up**: Moving state to the closest common ancestor
- **Controlled Components**: Input values controlled by React state
- **Component Composition**: Building UI from reusable components

## Installation

```bash
npm install
```

## Running the Application

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## How It Works

1. The App component maintains the state (temperature value and scale)
2. User enters a temperature in either Celsius or Fahrenheit input
3. The change is lifted up to the App component
4. App performs conversion and updates state
5. Both TemperatureInput and ResultDisplay components receive updated props
6. UI re-renders with the new values

## State Lifting Pattern

```
App (Shared State)
├── TemperatureInput (Celsius) - receives value via props
├── TemperatureInput (Fahrenheit) - receives value via props
└── ResultDisplay - receives converted value via props
```

## Author

Created as a demonstration of React component communication patterns.
