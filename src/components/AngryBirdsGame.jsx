import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GameObject } from '../game/GameObject';
import { LEVELS, PHYSICS } from '../game/constants';
import FloatingNature from './FloatingNature';
import { GameHUD, GameControls, LevelCompleteModal } from './GameUI';
import GameCanvas from './GameCanvas';

// Sound assets
const selectSound = new Audio('/sounds/select.mp3');
const flySound = new Audio('/sounds/fly.mp3');
const themeSound = new Audio('/sounds/theme.mp3');

const AngryBirdsGame = () => {
  const canvasRef = useRef(null);
  const gameStateRef = useRef({
    level: 1,
    score: 0,
    birds: 3,
    bestScore: 0, // Overall best score
    levelBestScores: {}, // New: Stores best score for each level
    gameObjects: [],
    bird: null,
    slingshot: { x: 150, y: 400 },
    isAiming: false,
    isDragging: false,
    mousePos: { x: 0, y: 0 },
    trajectory: [],
    levelComplete: false,
    animationId: null
  });

  const [gameState, setGameState] = useState({
    level: 1,
    score: 0,
    birds: 3,
    bestScore: 0, // Overall best score
    levelBestScores: {}, // New: Stores best score for each level
    levelComplete: false,
    isGameComplete: false,
    currentTheme: 'morning',
    isMuted: false // New state for sound control
  });

  const toggleMute = useCallback(() => {
    setGameState(prevState => ({ ...prevState, isMuted: !prevState.isMuted }));
  }, []);

  const updateGameState = useCallback(() => {
    const state = gameStateRef.current;
    const currentLevel = LEVELS[state.level - 1];
    setGameState({
      level: state.level,
      score: state.score,
      birds: state.birds,
      bestScore: state.bestScore, // Overall best score
      levelBestScores: state.levelBestScores, // Pass levelBestScores to state
      levelComplete: state.levelComplete,
      isGameComplete: state.level > LEVELS.length,
      currentTheme: currentLevel?.theme || 'morning'
    });
  }, []);

  const loadLevel = useCallback((levelNum) => {
    const state = gameStateRef.current;
    
    if (levelNum > LEVELS.length) {
      state.levelComplete = true;
      updateGameState();
      return;
    }

    const level = LEVELS[levelNum - 1];
    state.gameObjects = [];
    state.bird = null;
    state.birds = 4;
    state.levelComplete = false;
    state.level = levelNum;
    state.score = 0; // Reset current score for the new level
    // Load best score for the current level
    state.bestScore = state.levelBestScores[levelNum] || 0;

    // Add structures
    level.structures.forEach(struct => {
      state.gameObjects.push(new GameObject(
        struct.x, struct.y, struct.width, struct.height,
        struct.color, struct.type
      ));
    });

    // Add pigs
    level.pigs.forEach(pig => {
      state.gameObjects.push(new GameObject(
        pig.x, pig.y, pig.width, pig.height,
        pig.color, pig.type
      ));
    });

    updateGameState();
  }, [updateGameState]);

  const handleScore = useCallback((points) => {
    const state = gameStateRef.current;
    state.score += points;
    // Update overall best score
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
    }
    updateGameState();
  }, [updateGameState]);

  const checkCollisions = useCallback(() => {
    const state = gameStateRef.current;
    
    if (!state || !state.gameObjects) return;
    
    for (let i = 0; i < state.gameObjects.length; i++) {
      for (let j = i + 1; j < state.gameObjects.length; j++) {
        const obj1 = state.gameObjects[i];
        const obj2 = state.gameObjects[j];
        
        if (!obj1 || !obj2 || obj1.destroyed || obj2.destroyed) continue;
        
        // Check for collision
        if (obj1.x < obj2.x + obj2.width &&
            obj1.x + obj1.width > obj2.x &&
            obj1.y < obj2.y + obj2.height &&
            obj1.y + obj1.height > obj2.y) {
          
          const speed1 = Math.sqrt((obj1.vx || 0)**2 + (obj1.vy || 0)**2);
          const speed2 = Math.sqrt((obj2.vx || 0)**2 + (obj2.vy || 0)**2);
          
            // Only apply damage if speed is significant
            if (speed1 > 3) {
              obj2.takeDamage(1, handleScore);
            }
            if (speed2 > 3) {
              obj1.takeDamage(1, handleScore);
            }          // Safe collision response
          // Simple elastic collision response
          const tempVx1 = obj1.vx;
          const tempVy1 = obj1.vy;
          obj1.vx = obj2.vx;
          obj1.vy = obj2.vy;
          obj2.vx = tempVx1;
          obj2.vy = tempVy1;

          // Separate overlapping objects to prevent sticking
          const overlapX = Math.max(0, Math.min(obj1.x + obj1.width, obj2.x + obj2.width) - Math.max(obj1.x, obj2.x));
          const overlapY = Math.max(0, Math.min(obj1.y + obj1.height, obj2.y + obj2.height) - Math.max(obj1.y, obj2.y));

          if (overlapX < overlapY) {
            if (obj1.x < obj2.x) {
              obj1.x -= overlapX / 2;
              obj2.x += overlapX / 2;
            } else {
              obj1.x += overlapX / 2;
              obj2.x -= overlapX / 2;
            }
          } else {
            if (obj1.y < obj2.y) {
              obj1.y -= overlapY / 2;
              obj2.y += overlapY / 2;
            } else {
              obj1.y += overlapY / 2;
              obj2.y -= overlapY / 2;
            }
          }
        }
      }
    }
  }, [handleScore]);

  const checkLevelComplete = useCallback(() => {
    const state = gameStateRef.current;
    const pigsRemaining = state.gameObjects.filter(obj => 
      (obj.type === 'pig' || obj.type === 'boss_pig') && !obj.destroyed
    ).length;

    if (pigsRemaining === 0 && !state.levelComplete) {
      state.levelComplete = true;
      state.score += state.birds * 10000; // Bonus for remaining birds
      // Update level-specific best score
      if (state.score > (state.levelBestScores[state.level] || 0)) {
        state.levelBestScores[state.level] = state.score;
      }
      updateGameState();
    } else if (state.birds === 0 && !state.bird && pigsRemaining > 0) {
      setTimeout(() => {
        loadLevel(state.level); // Restart current level if no birds left and pigs remain
      }, 1000);
    }
  }, [updateGameState, loadLevel]);

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const state = gameStateRef.current;

    // Safe guard against null state
    if (!state || !state.gameObjects) {
      requestAnimationFrame(gameLoop);
      return;
    }

    // Update with error handling
    state.gameObjects = state.gameObjects.filter(obj => obj && !obj.destroyed);
    
    state.gameObjects.forEach(obj => {
      try {
        if (obj && typeof obj.update === 'function') {
          obj.update(canvas.height);
        }
      } catch (error) {
        console.error('Error updating game object:', error);
      }
    });

    // Handle bird state
    if (state.bird) {
      try {
        const speed = Math.sqrt(state.bird.vx**2 + state.bird.vy**2);
        if (state.bird.destroyed || speed < 0.5) {
          state.bird = null;
        }
      } catch (error) {
        console.error('Error handling bird state:', error);
        state.bird = null;
      }
    }

    checkCollisions();
    checkLevelComplete();

    // Draw
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ground
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(0, canvas.height - 50, canvas.width, 50);

    // Draw slingshot
    drawSlingshot(ctx, state);

    // Draw trajectory
    if (state.trajectory.length > 1) {
      drawTrajectory(ctx, state.trajectory);
    }

    // Game objects
    state.gameObjects.forEach(obj => obj.draw(ctx));

    // Ready bird indicator
    if (!state.bird && state.birds > 0 && !state.isAiming && !state.levelComplete) {
      drawReadyBird(ctx, state.slingshot);
    }

    state.animationId = requestAnimationFrame(gameLoop);
  }, [checkCollisions, checkLevelComplete]);

  const drawSlingshot = (ctx, state) => {
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(state.slingshot.x - 20, state.slingshot.y + 50);
    ctx.lineTo(state.slingshot.x - 10, state.slingshot.y - 50);
    ctx.moveTo(state.slingshot.x + 10, state.slingshot.y - 50);
    ctx.lineTo(state.slingshot.x + 20, state.slingshot.y + 50);
    ctx.stroke();

    if (state.isAiming && !state.bird && state.birds > 0) {
      drawAimingBird(ctx, state);
    }
  };

  const drawAimingBird = (ctx, state) => {
    // Draw slingshot bands
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 3;
    
    // Draw bands behind the bird
    ctx.beginPath();
    ctx.moveTo(state.slingshot.x - 10, state.slingshot.y - 30);
    ctx.lineTo(state.mousePos.x - 15, state.mousePos.y);
    ctx.moveTo(state.slingshot.x + 10, state.slingshot.y - 30);
    ctx.lineTo(state.mousePos.x + 15, state.mousePos.y);
    ctx.stroke();

    // Calculate angle based on launch direction
    const dx = state.mousePos.x - state.slingshot.x;
    const dy = state.mousePos.y - state.slingshot.y;
    const angle = Math.atan2(dy, dx) + Math.PI; // Point in launch direction
    
    // Draw the bird body
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(state.mousePos.x, state.mousePos.y, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw beak in launch direction
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.save();
    ctx.translate(state.mousePos.x, state.mousePos.y);
    ctx.rotate(angle);
    // Make beak slightly longer for better visibility
    ctx.moveTo(15, 0);
    ctx.lineTo(25, -4);
    ctx.lineTo(25, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const drawTrajectory = (ctx, trajectory) => {
    if (!trajectory.length) return;

    // Draw the dotted line path
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(trajectory[0].x, trajectory[0].y);
    
    for (let i = 1; i < trajectory.length; i++) {
      ctx.lineTo(trajectory[i].x, trajectory[i].y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw dots on top of the line for better visibility
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    for (let i = 0; i < trajectory.length; i += 2) {
      const point = trajectory[i];
      ctx.beginPath();
      ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Draw direction arrow at the start
    if (trajectory.length > 1) {
      const dx = trajectory[1].x - trajectory[0].x;
      const dy = trajectory[1].y - trajectory[0].y;
      const angle = Math.atan2(dy, dx);
      
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(trajectory[0].x, trajectory[0].y);
      ctx.lineTo(
        trajectory[0].x + Math.cos(angle) * 25,
        trajectory[0].y + Math.sin(angle) * 25
      );
      ctx.stroke();
    }
  };

  const drawReadyBird = (ctx, slingshot) => {
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(slingshot.x, slingshot.y, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw beak pointing slightly upward for ready position
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.save();
    ctx.translate(slingshot.x, slingshot.y);
    ctx.rotate(-Math.PI / 6);  // Angle the beak slightly upward
    ctx.moveTo(15, 0);
    ctx.lineTo(22, -3);
    ctx.lineTo(22, 3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const handleMouseDown = useCallback((e) => {
    const canvas = canvasRef.current;
    const state = gameStateRef.current;
    if (!canvas || state.levelComplete) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;

    if (!state.bird && state.birds > 0) {
      const dist = Math.sqrt((x - state.slingshot.x)**2 + (y - state.slingshot.y)**2);
      const isMobile = window.innerWidth <= 768 ? 150 : 100;
      const touchRadius = isMobile ? 150 : 100;
      
      if (dist < touchRadius) {
        state.isDragging = true;
        state.isAiming = true;
        state.mousePos.x = x;
        state.mousePos.y = y;
        if (!gameState.isMuted) { // Play select sound on drag start
          selectSound.currentTime = 0;
          selectSound.play();
          } else {
            selectSound.muted = true;
        }
      }
    }
  }, []);

  const handleMouseMove = useCallback((e) => {
    const canvas = canvasRef.current;
    const state = gameStateRef.current;
    if (!canvas) return;

    e.preventDefault();  // Prevent scrolling on mobile
    
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;
    
    state.mousePos.x = x;
    state.mousePos.y = y;

    if (state.isDragging) {
      e.preventDefault();
      
      const dx = state.mousePos.x - state.slingshot.x;
      const dy = state.mousePos.y - state.slingshot.y;
      
      const maxDist = window.innerWidth <= 768 ? 120 : 150;
      const dist = Math.sqrt(dx**2 + dy**2);
      
      if (dist > maxDist) {
        state.mousePos.x = state.slingshot.x + (dx / dist) * maxDist;
        state.mousePos.y = state.slingshot.y + (dy / dist) * maxDist;
      }
      
      // Always calculate trajectory when dragging
      if (dist > 10) { // Only show trajectory if pulled back a bit
        calculateTrajectory(state);
      } else {
        state.trajectory = []; // Clear trajectory when not pulled back enough
      }
    }
  }, []);

  const calculateTrajectory = (state) => {
    const canvas = canvasRef.current;
    const finalDx = state.mousePos.x - state.slingshot.x;
    const finalDy = state.mousePos.y - state.slingshot.y;
    
    // Calculate power based on pull distance
    const dist = Math.sqrt(finalDx * finalDx + finalDy * finalDy);
    const maxDist = window.innerWidth <= 768 ? 120 : 150;
    const power = Math.min(dist / maxDist, 1); // Normalize power between 0 and 1
    
    // Calculate initial velocity
    const velocityScale = Math.min(canvas.width, canvas.height) / 800;
    const maxVelocity = 18;
    
    state.trajectory = [];
    let x = state.slingshot.x;
    let y = state.slingshot.y;

    // Calculate initial velocities with proper scaling
    let vx = Math.max(-maxVelocity, Math.min(-finalDx * 0.15 * velocityScale * power, maxVelocity));
    let vy = Math.max(-maxVelocity, Math.min(-finalDy * 0.15 * velocityScale * power, maxVelocity));
    
    // Predict trajectory using the same physics as GameObject
    const points = 30;
    for (let i = 0; i < points; i++) {
      // Store current position
      state.trajectory.push({ x, y });
      
      // Update velocity with gravity and friction
      vy += PHYSICS.gravity;
      vx *= PHYSICS.friction;
      vy *= PHYSICS.friction;
      
      // Update position
      x += vx;
      y += vy;
      
      // Stop if trajectory hits the ground or goes too far
      if (y > canvas.height - 50) {
        state.trajectory.push({ x, y: canvas.height - 50 });
        break;
      }
      
      if (x > canvas.width * 0.9 || x < 0) {
        break;
      }
    }
  };

  const handleMouseUp = useCallback(() => {
    const state = gameStateRef.current;
    const canvas = canvasRef.current;
    
    if (state.isDragging && !state.bird && state.birds > 0) {
      const dx = state.mousePos.x - state.slingshot.x;
      const dy = state.mousePos.y - state.slingshot.y;
      
      // Adjust bird size based on screen size
      const birdSize = Math.min(30, canvas.width * 0.03);
      
      // Create new bird
      state.bird = new GameObject(
        state.slingshot.x - birdSize/2,
        state.slingshot.y - birdSize/2,
        birdSize,
        birdSize,
        '#dc2626',
        'bird'
      );
      
      // Calculate launch power and velocity
      const maxDist = window.innerWidth <= 768 ? 120 : 150;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const power = Math.min(dist / maxDist, 1);
      
      const velocityScale = Math.min(canvas.width, canvas.height) / 800;
      const maxVelocity = 18;
      const launchPower = 0.15 * velocityScale * power;
      
      // Set initial velocities
      state.bird.vx = Math.max(-maxVelocity, Math.min(-dx * launchPower, maxVelocity));
      state.bird.vy = Math.max(-maxVelocity, Math.min(-dy * launchPower, maxVelocity));
      
      state.birds--;
      state.gameObjects.push(state.bird);
      
      updateGameState();
      if (!gameState.isMuted) { // Play fly sound on launch
        flySound.currentTime = 0;
        flySound.play();
        } else {
          flySound.muted = true;
      }
    }
    
    state.isDragging = false;
    state.isAiming = false;
    state.trajectory = [];
  }, [updateGameState]);

  const nextLevel = useCallback(() => {
    loadLevel(gameStateRef.current.level + 1);
  }, [loadLevel]);

  const restartLevel = useCallback(() => {
    const state = gameStateRef.current;
    if (gameState.isGameComplete) {
      state.level = 1;
      state.score = 0;
      state.levelBestScores = {}; // Reset all best scores for a new game
      loadLevel(1);
    } else {
      state.score = 0; // Reset current score for restart
      loadLevel(state.level);
    }
  }, [loadLevel, gameState.isGameComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const state = gameStateRef.current;
      const isPortrait = window.innerWidth < window.innerHeight;
      const isMobile = window.innerWidth <= 768;
      
      if (isPortrait && isMobile) {
        // Portrait mobile - position slingshot more to the left and higher
        state.slingshot.x = canvas.width * 0.2;
        state.slingshot.y = canvas.height * 0.6;
      } else if (!isPortrait && isMobile) {
        // Landscape mobile - ensure slingshot is positioned well
        state.slingshot.x = Math.max(100, canvas.width * 0.15);
        state.slingshot.y = canvas.height * 0.6;
      } else {
        // Desktop - keep slingshot in a good position regardless of window size
        state.slingshot.x = Math.max(150, Math.min(200, canvas.width * 0.15));
        state.slingshot.y = canvas.height * 0.6;
      }

      // Scale game objects based on screen size
      const baseScale = Math.min(canvas.width, canvas.height) / 1000;
      gameStateRef.current.gameScale = Math.max(0.8, Math.min(1.2, baseScale));
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    loadLevel(1);
    gameLoop();

    themeSound.loop = true;
    themeSound.volume = 0.2; // Low volume
    themeSound.play().catch(e => console.error("Error playing theme sound:", e));

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (gameStateRef.current.animationId) {
        cancelAnimationFrame(gameStateRef.current.animationId);
      }
      themeSound.pause();
      themeSound.currentTime = 0;
    };
  }, [loadLevel, gameLoop]);

  useEffect(() => {
    if (gameState.isMuted) {
      themeSound.pause();
    } else {
      themeSound.play().catch(e => console.error("Error playing theme sound:", e));
    }
    selectSound.muted = gameState.isMuted;
    flySound.muted = gameState.isMuted;
  }, [gameState.isMuted]);

  // Responsive landscape aspect ratio container
  const [isPortrait, setIsPortrait] = useState(window.innerWidth < window.innerHeight);
  useEffect(() => {
    const handleResize = () => setIsPortrait(window.innerWidth < window.innerHeight);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`flex items-center justify-center w-full h-screen overflow-hidden bg-gradient-to-b ${LEVELS[gameState.level - 1]?.bgGradient || 'from-sky-300 via-emerald-200 to-emerald-400'}`}>
      {/* Landscape aspect ratio box */}
      <div className="relative aspect-video w-full max-w-4xl h-auto flex flex-col items-center justify-center bg-transparent">
        <FloatingNature theme={gameState.currentTheme} />
        <GameHUD
          level={gameState.level}
          score={gameState.score}
          birds={gameState.birds}
          bestScore={gameState.levelBestScores[gameState.level] || 0}
          isMuted={gameState.isMuted}
          toggleMute={toggleMute}
        />
        <GameControls
          isMuted={gameState.isMuted}
          toggleMute={toggleMute}
        />
        <LevelCompleteModal
          isOpen={gameState.levelComplete}
          level={gameState.level}
          score={gameState.score}
          bestScore={gameState.levelBestScores[gameState.level] || 0}
          isGameComplete={gameState.isGameComplete}
          onNext={nextLevel}
          onRestart={restartLevel}
        />
        <GameCanvas
          canvasRef={canvasRef}
          gameState={gameState}
          handleMouseDown={handleMouseDown}
          handleMouseMove={handleMouseMove}
          handleMouseUp={handleMouseUp}
        />
        {/* Mobile orientation hint: only show in portrait mode */}
        {/* Mobile orientation hint: only show in portrait mode */}
        {isPortrait && window.innerWidth < 700 && (
          <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none">
            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg text-white text-center">
              <div className="text-2xl mb-2">📱</div>
              <div className="text-sm">Rotate your device for better gameplay</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AngryBirdsGame;
