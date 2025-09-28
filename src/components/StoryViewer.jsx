import React, { useState, useEffect, useRef } from 'react';
import ProgressBar from './ProgressBar.jsx';
import '../styles/StoryViewer.css';

const StoryViewer = ({ 
  stories, 
  currentUserIndex, 
  currentStoryIndex, 
  onClose, 
  onNavigate 
}) => {
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const pausedTimeRef = useRef(0);

  const currentUser = stories[currentUserIndex];
  const currentStory = currentUser?.stories[currentStoryIndex];
  const totalStories = currentUser?.stories.length || 0;

  // Reset progress when story changes
  useEffect(() => {
    setProgress(0);
    setImageLoaded(false);
    pausedTimeRef.current = 0;
    startTimeRef.current = Date.now();
  }, [currentUserIndex, currentStoryIndex]);

  // Handle 5-second auto-advance timer
  useEffect(() => {
    if (!imageLoaded || isPaused) return;

    const duration = 5000; // 5 seconds
    startTimeRef.current = Date.now() - pausedTimeRef.current;

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = (elapsed / duration) * 100;

      if (newProgress >= 100) {
        setProgress(100);
        clearInterval(intervalRef.current);
        // Auto-advance to next story
        setTimeout(() => onNavigate('next'), 100);
      } else {
        setProgress(newProgress);
      }
    }, 50);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [imageLoaded, isPaused, currentUserIndex, currentStoryIndex, onNavigate]);

  // Handle pause/resume on press and hold
  const handleMouseDown = () => {
    if (intervalRef.current) {
      pausedTimeRef.current = Date.now() - startTimeRef.current;
      setIsPaused(true);
      clearInterval(intervalRef.current);
    }
  };

  const handleMouseUp = () => {
    setIsPaused(false);
  };

  // Handle tap navigation
  const handleTapLeft = (e) => {
    e.stopPropagation();
    onNavigate('prev');
  };

  const handleTapRight = (e) => {
    e.stopPropagation();
    onNavigate('next');
  };

  // Handle image load
  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowLeft':
          onNavigate('prev');
          break;
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          onNavigate('next');
          break;
        case 'Escape':
          onClose();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [onNavigate, onClose]);

  // Prevent body scroll when viewer is open
  useEffect(() => {
    document.body.classList.add('story-viewer-open');
    return () => {
      document.body.classList.remove('story-viewer-open');
    };
  }, []);

  if (!currentStory) return null;

  return (
    <div className="story-viewer-overlay">
      <div 
        className="story-viewer"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
      >
        {/* Progress Bar */}
        <ProgressBar
          totalStories={totalStories}
          currentStoryIndex={currentStoryIndex}
          progress={progress}
          isPaused={isPaused}
        />

        {/* Header */}
        <div className="story-header">
          <div className="story-user-info">
            <img 
              src={currentUser.profilePic} 
              alt={currentUser.user}
              className="story-header-avatar"
            />
            <span className="story-header-username">{currentUser.user}</span>
            <span className="story-timestamp">{currentStory.timestamp}</span>
          </div>
          <button 
            className="story-close-btn"
            onClick={onClose}
            aria-label="Close story"
          >
            ×
          </button>
        </div>

        {/* Story Content */}
        <div className="story-content">
          {!imageLoaded && (
            <div className="story-loading">
              <div className="story-loading-spinner"></div>
            </div>
          )}
          <img 
            src={currentStory.image}
            alt="Story content"
            className="story-image"
            onLoad={handleImageLoad}
            style={{ opacity: imageLoaded ? 1 : 0 }}
          />
        </div>

        {/* Navigation Zones */}
        <div 
          className="tap-zone tap-zone-left"
          onClick={handleTapLeft}
          aria-label="Previous story"
        />
        <div 
          className="tap-zone tap-zone-right"
          onClick={handleTapRight}
          aria-label="Next story"
        />

        {/* Pause Indicator */}
        {isPaused && (
          <div className="pause-indicator">
            <div className="pause-icon">⏸</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryViewer;