import { Button } from "./ui/button";
import compImage from "../assets/sprites/comp.png";
import winImage from "../assets/sprites/win.png";

interface LevelCompleteScreenProps {
  level: number;
  score: number;
  onNextLevel: () => void;
  onMainMenu: () => void;
  isLastLevel: boolean;
}

export const LevelCompleteScreen = ({
  level,
  score,
  onNextLevel,
  onMainMenu,
  isLastLevel,
}: LevelCompleteScreenProps) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-game-success/95 backdrop-blur-sm rounded-lg">
      <div className="flex flex-col items-center justify-center text-center space-y-6 animate-fade-in p-8">
        <h1 className="text-5xl font-bold text-white">
          {isLastLevel ? "🎉 Game Complete! 🎉" : "Level Complete!"}
        </h1>
        
        {/* Display comp.png for level completion, win.png for game win */}
        <div className="flex items-center justify-center">
          <img 
            src={isLastLevel ? winImage : compImage} 
            alt={isLastLevel ? "Game Win" : "Level Complete"} 
            className="w-48 h-48 object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
        
        <div className="text-xl text-white">
          <p>Level {level} Completed</p>
          <p className="text-2xl font-bold text-accent mt-2">Score: {score}</p>
        </div>
        
        <div className="flex gap-4">
          {!isLastLevel && (
            <Button
              onClick={onNextLevel}
              size="lg"
              className="text-lg px-8 py-4 bg-primary hover:bg-primary/90"
            >
              Next Level
            </Button>
          )}
          
          <Button
            onClick={onMainMenu}
            size="lg"
            variant="outline"
            className="text-lg px-8 py-4 bg-white text-foreground hover:bg-white/90"
          >
            Main Menu
          </Button>
        </div>
      </div>
    </div>
  );
};
