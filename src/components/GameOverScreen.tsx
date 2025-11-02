import { Button } from "./ui/button";
import deathImage from "../assets/sprites/death.png";

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
  onMainMenu: () => void;
}

export const GameOverScreen = ({ score, onRestart, onMainMenu }: GameOverScreenProps) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-destructive/95 backdrop-blur-sm rounded-lg">
      <div className="flex flex-col items-center justify-center text-center space-y-8 animate-fade-in p-8">
        <h1 className="text-6xl font-bold text-destructive-foreground mb-4">Game Over!</h1>
        
        {/* Death Image */}
        <div className="flex items-center justify-center">
          <img 
            src={deathImage} 
            alt="Game Over" 
            className="w-48 h-48 object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
        
        <div className="text-2xl text-destructive-foreground space-y-2">
          <p className="font-semibold">Final Score:</p>
          <p className="text-5xl font-bold text-accent">{score}</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button
            onClick={onRestart}
            size="lg"
            variant="secondary"
            className="text-lg px-10 py-6 min-w-[160px]"
          >
            Retry
          </Button>
          
          <Button
            onClick={onMainMenu}
            size="lg"
            variant="outline"
            className="text-lg px-10 py-6 min-w-[160px]"
          >
            Main Menu
          </Button>
        </div>
      </div>
    </div>
  );
};
