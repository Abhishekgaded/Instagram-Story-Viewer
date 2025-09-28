import React from 'react';
import '../styles/StoriesList.css';

const StoriesList = ({ stories, onStorySelect }) => {
  
  const handleStoryClick = (userIndex) => {
    onStorySelect(userIndex, 0); // Start with first story of the user
  };

  return (
    <div className="stories-container">
      <div className="stories-list">
        {stories.map((user, userIndex) => (
          <div 
            key={user.id}
            className="story-item"
            onClick={() => handleStoryClick(userIndex)}
          >
            <div className="story-ring">
              <img 
                src={user.profilePic} 
                alt={`${user.user}'s profile`}
                className="story-avatar"
                loading="lazy"
              />
            </div>
            <span className="story-username">{user.user}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoriesList;