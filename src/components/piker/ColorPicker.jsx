import React, { useState, useEffect } from 'react';
import './ColorPicker.css';  

const ColorPicker = () => {
  const [color, setColor] = useState('white');

  useEffect(() => {
    console.log({color}); }, [color]
    ); 

  const handleColorChange = (newColor) => {
    setColor(newColor);
    };

  return (
    <div className="color-picker">
      <div
        className="color-picker_box"
        style={{ backgroundColor: color }}  
      ></div>
      <div className="color-picker_buttons">
        <button
          className="color-picker_button color-picker_button--red"
          onClick={() => handleColorChange('red')}
        >
          Red
        </button>
        <button
          className="color-picker_button color-picker_button--green"
          onClick={() => handleColorChange('green')}
        >
          Green
        </button>
        <button
          className="color-picker_button color-picker_button--blue"
          onClick={() => handleColorChange('blue')}
        >
          Blue
        </button>
      </div>
    </div>
  );
};

export default ColorPicker;
