import React, { useState, useEffect } from 'react';
import { FLOATING_ELEMENTS } from '../game/constants';

const FloatingNature = ({ theme }) => {
  const [elements, setElements] = useState([]);
  
  useEffect(() => {
    const themeElements = FLOATING_ELEMENTS[theme] || FLOATING_ELEMENTS.morning;
    const newElements = [];
    
    // Create 15-20 floating elements
    for (let i = 0; i < 18; i++) {
      const element = themeElements[Math.floor(Math.random() * themeElements.length)];
      newElements.push({
        id: i,
        ...element,
        x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
        y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
        size: Math.random() * 20 + 15,
        speed: Math.random() * 2 + 0.5,
        direction: Math.random() * 360,
        opacity: Math.random() * 0.6 + 0.2,
        rotation: Math.random() * 360
      });
    }
    
    setElements(newElements);
  }, [theme]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute"
          style={{
            left: `${element.x}px`,
            top: `${element.y}px`,
            fontSize: `${element.size}px`,
            opacity: element.opacity,
            animation: `float-nature ${15 + Math.random() * 10}s infinite linear`,
            transform: `rotate(${element.rotation}deg)`
          }}
        >
          {element.emoji}
        </div>
      ))}
      
      <style jsx>{`
        @keyframes float-nature {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(50px, 30px) rotate(90deg); }
          50% { transform: translate(40px, 50px) rotate(180deg); }
          75% { transform: translate(60px, 20px) rotate(270deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default FloatingNature;
