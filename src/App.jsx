import React from 'react';
import ScrollSequence from './components/ScrollSequence';
import OverlayContent from './components/OverlayContent';

function App() {
  return (
    <div className="app-container">
      {/* 
        The sequence and overlay are fixed on the screen, 
        but we need a tall container to allow scrolling.
      */}
      <div className="scroll-space"></div>
      
      <div className="fixed-content">
        <ScrollSequence />
        <OverlayContent />
      </div>
    </div>
  );
}

export default App;
