import React from 'react';
import '../styles/ProgressBar.css';



const ProgressBar = ({ 
  totalStories, 
  currentStoryIndex, 
  progress, 
  isPaused 
}) => {
  
  return (
    <div className="progress-container">
      {Array.from({ length: totalStories }, (_, index) => (
        <div 
          key={index} 
          className="progress-bar"
        >
          <div 
            className={`progress-fill ${
              index < currentStoryIndex 
                ? 'completed' 
                : index === currentStoryIndex 
                  ? 'active' 
                  : 'pending'
            } ${isPaused ? 'paused' : ''}`}
            style={{
              width: index === currentStoryIndex 
                ? `${progress}%` 
                : index < currentStoryIndex 
                  ? '100%' 
                  : '0%'
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default ProgressBar;