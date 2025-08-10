import React, { useState, useEffect } from 'react';
import './App.css';
import AngryBirdsGame from './components/AngryBirdsGame';
import posterImage from './assets/poster.png'; // Import the poster image

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // Adjust loading time as needed

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      {isLoading ? (
        <div className="loading-screen fixed inset-0 bg-black z-50">
          <img src={posterImage} alt="Loading Game" className="loading-poster" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center">
            <div className="text-2xl font-bold mb-4">Loading...</div>
            <div className="loader"></div> {/* Simple CSS loader */}
          </div>
        </div>
      ) : (
        <AngryBirdsGame />
      )}
    </div>
  );
}

export default App;
