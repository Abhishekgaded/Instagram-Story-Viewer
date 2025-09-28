import React, { useState, useEffect } from 'react';
import StoriesList from './components/StoriesList.jsx';
import StoryViewer from './components/StoryViewer.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import storiesData from './data/stories.json';
import './App.css';

function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  // Load stories data
  useEffect(() => {
    const loadStories = async () => {
      try {
        // Simulate loading from external file
        await new Promise(resolve => setTimeout(resolve, 1000));
        setStories(storiesData);
        setLoading(false);
      } catch (error) {
        console.error('Error loading stories:', error);
        setLoading(false);
      }
    };

    loadStories();
  }, []);

  // Handle story selection from the list
  const handleStorySelect = (userIndex, storyIndex = 0) => {
    setCurrentUserIndex(userIndex);
    setCurrentStoryIndex(storyIndex);
    setIsViewerOpen(true);
  };

  // Handle closing the story viewer
  const handleCloseViewer = () => {
    setIsViewerOpen(false);
  };

  // Handle story navigation
  const handleStoryNavigation = (direction) => {
    const currentUser = stories[currentUserIndex];
    const totalStories = currentUser.stories.length;

    if (direction === 'next') {
      if (currentStoryIndex < totalStories - 1) {
        // Next story in current user's stories
        setCurrentStoryIndex(currentStoryIndex + 1);
      } else {
        // Move to next user's first story
        if (currentUserIndex < stories.length - 1) {
          setCurrentUserIndex(currentUserIndex + 1);
          setCurrentStoryIndex(0);
        } else {
          // End of all stories
          handleCloseViewer();
        }
      }
    } else if (direction === 'prev') {
      if (currentStoryIndex > 0) {
        // Previous story in current user's stories
        setCurrentStoryIndex(currentStoryIndex - 1);
      } else {
        // Move to previous user's last story
        if (currentUserIndex > 0) {
          const prevUserIndex = currentUserIndex - 1;
          const prevUserLastStory = stories[prevUserIndex].stories.length - 1;
          setCurrentUserIndex(prevUserIndex);
          setCurrentStoryIndex(prevUserLastStory);
        }
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>Stories</h1>
      </div>
      
      <StoriesList 
        stories={stories} 
        onStorySelect={handleStorySelect}
      />
      
      {isViewerOpen && (
        <StoryViewer
          stories={stories}
          currentUserIndex={currentUserIndex}
          currentStoryIndex={currentStoryIndex}
          onClose={handleCloseViewer}
          onNavigate={handleStoryNavigation}
        />
      )}
    </div>
  );
}

export default App;