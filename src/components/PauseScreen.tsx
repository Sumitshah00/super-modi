import { Button } from "./ui/button";
import pauseImage from "../assets/sprites/pause.png";

interface PauseScreenProps {
  onResume: () => void;
  onMainMenu: () => void;
}

export const PauseScreen = ({ onResume, onMainMenu }: PauseScreenProps) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background/95 backdrop-blur-sm rounded-lg">
      <div className="flex flex-col items-center justify-center text-center space-y-8 animate-scale-in p-8">
        <h1 className="text-6xl font-bold text-foreground mb-4">Paused</h1>
        
        {/* Pause Image */}
        <div className="flex items-center justify-center">
          <img 
            src={pauseImage} 
            alt="Paused" 
            className="w-48 h-48 object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Button
            onClick={onResume}
            size="lg"
            className="text-lg px-10 py-6 min-w-[160px]"
          >
            Resume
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
