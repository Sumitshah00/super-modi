import { useEffect, useRef, useState } from "react";
import { Game } from "../game/Game";
import { GameState } from "../game/constants";
import { Difficulty } from "../game/Difficulty";
import { StartScreen } from "./StartScreen";
import { DifficultyScreen } from "./DifficultyScreen";
import { GameOverScreen } from "./GameOverScreen";
import { PauseScreen } from "./PauseScreen";
import { LevelCompleteScreen } from "./LevelCompleteScreen";
import { GameUI } from "./GameUI";
import { LivesDisplay } from "./LivesDisplay";
import { Maximize2, Minimize2 } from "lucide-react";
import { MobileControls } from "./MobileControls";
import { useIsMobile } from "../hooks/use-mobile";

export const GameCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [score, setScore] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [totalLevels, setTotalLevels] = useState(3);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [lives, setLives] = useState(3);
  const [maxLives, setMaxLives] = useState(3);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!canvasRef.current) return;

    const game = new Game(canvasRef.current);
    gameRef.current = game;

    game.onStateChange = (state) => {
      setGameState(state);
      if (state === GameState.PLAYING) {
        setCurrentLevel(game.getCurrentLevel());
      }
    };

    game.onScoreChange = (newScore) => {
      setScore(newScore);
    };

    game.onLivesChange = (currentLives, max) => {
      setLives(currentLives);
      setMaxLives(max);
    };

    setTotalLevels(game.getTotalLevels());

    return () => {
      game.stop();
    };
  }, []);

  const handleStart = async () => {
    // Enter fullscreen on Play Game button click
    if (containerRef.current && !document.fullscreenElement) {
      try {
        await containerRef.current.requestFullscreen();
      } catch (error) {
        console.log('Fullscreen not available:', error);
      }
    }
    setGameState(GameState.DIFFICULTY_SELECT);
    gameRef.current?.playStartAudio();
  };

  const handleDifficultySelect = (difficulty: Difficulty) => {
    gameRef.current?.setDifficulty(difficulty);
    gameRef.current?.start();
  };

  const handleRestart = () => {
    gameRef.current?.restart();
  };

  const handleResume = () => {
    gameRef.current?.resume();
  };

  const handleNextLevel = () => {
    gameRef.current?.nextLevel();
  };

  const handleMainMenu = () => {
    gameRef.current?.stopStartAudio();
    gameRef.current?.stop();
    setGameState(GameState.START);
    setScore(0);
    setCurrentLevel(1);
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (error) {
      console.error('Fullscreen error:', error);
    }
  };

  useEffect(() => {
    const scaleCanvas = () => {
      if (!canvasRef.current) return;

      const canvas = canvasRef.current;
      const isFS = !!document.fullscreenElement;
      
      // Get available space - use viewport dimensions for mobile
      let containerWidth, containerHeight;
      
      if (isMobile) {
        // On mobile, use full viewport dimensions
        containerWidth = window.innerWidth;
        containerHeight = window.innerHeight;
      } else {
        containerWidth = isFS ? window.innerWidth : containerRef.current?.clientWidth || window.innerWidth;
        containerHeight = isFS ? window.innerHeight : containerRef.current?.clientHeight || window.innerHeight;
      }
      
      // Calculate scale to fit while maintaining aspect ratio
      const scaleX = containerWidth / canvas.width;
      const scaleY = containerHeight / canvas.height;
      
      let scale;
      
      if (isMobile) {
        // On mobile: Use the larger scale to fill the screen better
        // This prioritizes filling the viewport while maintaining aspect ratio
        scale = Math.max(scaleX, scaleY) * 1.02; // Slightly larger to fill edges
      } else {
        // Desktop: Use smaller scale to fit within container
        scale = Math.min(scaleX, scaleY);
        if (!isFS) {
          scale = scale * 0.95; // Small margin on desktop
        } else {
          scale = scale * 0.98; // Small margin in fullscreen
        }
      }
      
      canvas.style.transform = `scale(${scale})`;
      canvas.style.transformOrigin = 'center center';
    };

    const handleFullscreenChange = () => {
      const isFS = !!document.fullscreenElement;
      setIsFullscreen(isFS);
      // Delay to ensure fullscreen dimensions are updated
      setTimeout(scaleCanvas, 100);
    };

    // Initial scale
    scaleCanvas();

    // Handle window resize for all screen sizes
    const handleResize = () => {
      scaleCanvas();
    };

    // Handle orientation change
    const handleOrientationChange = () => {
      setTimeout(() => {
        scaleCanvas();
      }, 200); // Delay for orientation change
    };

    // Use ResizeObserver for better performance
    const resizeObserver = new ResizeObserver(() => {
      scaleCanvas();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [isMobile]);


  return (
    <div className={`relative ${isMobile ? 'w-screen h-screen' : 'w-full h-full'} flex items-center justify-center bg-gradient-to-b from-game-sky to-background`}>
      <div 
        ref={containerRef} 
        className={`relative ${isMobile ? 'w-screen h-screen' : 'w-full h-full'}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          // Use game sky gradient background to match game background
          background: isMobile ? 'transparent' : 'transparent',
          overflow: 'hidden',
          // Remove any margins/padding that might cause borders
          margin: 0,
          padding: 0,
          // On mobile, ensure full viewport coverage
          ...(isMobile && {
            width: '100vw',
            height: '100vh',
            position: 'fixed',
            top: 0,
            left: 0
          })
        }}
      >
        <canvas
          ref={canvasRef}
          className=""
          style={{
            // Remove ALL borders, outlines, and shadows completely
            borderRadius: '0',
            border: 'none',
            outline: 'none',
            boxShadow: 'none',
            display: 'block',
            // Prevent default canvas sizing issues
            maxWidth: '100%',
            maxHeight: '100%',
            width: 'auto',
            height: 'auto',
            transformOrigin: 'center center'
          }}
        />
        
        {/* Fullscreen button - Hide on mobile */}
        {!isMobile && (
          <button
            onClick={toggleFullscreen}
            className="absolute top-4 right-4 p-2 bg-primary/80 hover:bg-primary text-white rounded-lg shadow-lg transition-all z-10"
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? <Minimize2 size={24} /> : <Maximize2 size={24} />}
          </button>
        )}
        
        {gameState === GameState.PLAYING && (
          <>
            <GameUI score={score} level={currentLevel} totalLevels={totalLevels} />
            <div className={`absolute ${isMobile ? 'top-2 right-2' : 'top-4 left-4'} z-10`}>
              <LivesDisplay lives={lives} maxLives={maxLives} />
            </div>
          </>
        )}
        
        {gameState === GameState.START && <StartScreen onStart={handleStart} />}
        
        {gameState === GameState.DIFFICULTY_SELECT && (
          <DifficultyScreen onSelect={handleDifficultySelect} />
        )}
        
        {gameState === GameState.PAUSED && (
          <PauseScreen onResume={handleResume} onMainMenu={handleMainMenu} />
        )}
        
        {gameState === GameState.GAME_OVER && (
          <GameOverScreen
            score={score}
            onRestart={handleRestart}
            onMainMenu={handleMainMenu}
          />
        )}
        
        {gameState === GameState.LEVEL_COMPLETE && (
          <LevelCompleteScreen
            level={currentLevel}
            score={score}
            onNextLevel={handleNextLevel}
            onMainMenu={handleMainMenu}
            isLastLevel={currentLevel === totalLevels}
          />
        )}
        
        {/* Mobile Controls */}
        {gameState === GameState.PLAYING && (
          <MobileControls
            onLeft={(pressed) => gameRef.current?.getInput().setLeft(pressed)}
            onRight={(pressed) => gameRef.current?.getInput().setRight(pressed)}
            onJump={(pressed) => gameRef.current?.getInput().setJump(pressed)}
          />
        )}
      </div>
    </div>
  );
};
