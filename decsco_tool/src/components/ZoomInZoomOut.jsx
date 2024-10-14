import React from 'react';

const ZoomInZoomOut = ({ onZoomIn, onZoomOut, currentZoom, minZoom, maxZoom }) => {
  return (
    <div className="zoom-controls">
      <button 
        onClick={onZoomIn} 
        className="zoom-button"
        disabled={currentZoom >= maxZoom}
      >
        A+
      </button>
      <span className="zoom-level">{Math.round(currentZoom * 100)}%</span>
      <button 
        onClick={onZoomOut} 
        className="zoom-button"
        disabled={currentZoom <= minZoom}
      >
        A-
      </button>
    </div>
  );
};

export default ZoomInZoomOut;