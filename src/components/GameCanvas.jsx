import React, { useRef, useEffect } from 'react';
import { GameObject } from '../game/GameObject';
import { LEVELS } from '../game/constants';

const GameCanvas = ({ 
  canvasRef,
  gameState,
  handleMouseDown,
  handleMouseMove,
  handleMouseUp
}) => {
  return (
    <canvas
      ref={canvasRef}
      className="block cursor-crosshair touch-none relative z-10"
      style={{ 
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none'
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
    />
  );
};

export default GameCanvas;
