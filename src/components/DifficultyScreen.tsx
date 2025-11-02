import { Button } from "./ui/button";
import { Difficulty } from "../game/Difficulty";

interface DifficultyScreenProps {
  onSelect: (difficulty: Difficulty) => void;
}

export const DifficultyScreen = ({ onSelect }: DifficultyScreenProps) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background/95 backdrop-blur-sm rounded-lg">
      <div className="text-center space-y-8 animate-fade-in p-8">
        <h1 className="text-6xl font-bold text-primary mb-8">Select Difficulty</h1>
        
        <div className="space-y-6 max-w-2xl">
          {/* Easy Mode */}
          <div className="bg-card p-6 rounded-lg border-2 border-green-500 hover:bg-green-500/10 transition-colors">
            <Button
              onClick={() => onSelect(Difficulty.EASY)}
              size="lg"
              variant="default"
              className="w-full text-2xl py-8 bg-green-600 hover:bg-green-700"
            >
              🌟 EASY
            </Button>
            <div className="mt-4 text-left space-y-2 text-sm">
              <p className="text-green-400">• 5 Hearts ❤️❤️❤️❤️❤️</p>
              <p className="text-green-400">• Respawn at death location</p>
              <p className="text-green-400">• Fewer enemies</p>
              <p className="text-muted-foreground italic">Perfect for beginners!</p>
            </div>
          </div>

          {/* Medium Mode */}
          <div className="bg-card p-6 rounded-lg border-2 border-yellow-500 hover:bg-yellow-500/10 transition-colors">
            <Button
              onClick={() => onSelect(Difficulty.MEDIUM)}
              size="lg"
              variant="default"
              className="w-full text-2xl py-8 bg-yellow-600 hover:bg-yellow-700"
            >
              ⚔️ MEDIUM
            </Button>
            <div className="mt-4 text-left space-y-2 text-sm">
              <p className="text-yellow-400">• 3 Hearts ❤️❤️❤️</p>
              <p className="text-yellow-400">• Respawn at level start</p>
              <p className="text-yellow-400">• Normal enemies</p>
              <p className="text-muted-foreground italic">Balanced challenge!</p>
            </div>
          </div>

          {/* Hard Mode */}
          <div className="bg-card p-6 rounded-lg border-2 border-red-500 hover:bg-red-500/10 transition-colors">
            <Button
              onClick={() => onSelect(Difficulty.HARD)}
              size="lg"
              variant="destructive"
              className="w-full text-2xl py-8 bg-red-600 hover:bg-red-700"
            >
              💀 HARD
            </Button>
            <div className="mt-4 text-left space-y-2 text-sm">
              <p className="text-red-400">• 1 Heart ❤️</p>
              <p className="text-red-400">• Restart from Level 1 on death</p>
              <p className="text-red-400">• Normal enemies</p>
              <p className="text-muted-foreground italic">For experts only!</p>
            </div>
          </div>
        </div>

        <p className="text-muted-foreground mt-8">
          Choose wisely! The difficulty affects your entire run.
        </p>
      </div>
    </div>
  );
};
