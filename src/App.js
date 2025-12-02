import React from 'react';
import './App.css';
import ColorPicker from './components/piker/ColorPicker'; 

function App() {
  return (
    <div className="App">
      <header className="App-header"> 
        <h1>Color Picker</h1> 
      </header>
      
      <ColorPicker /> 
    </div>
  );
}

export default App;
