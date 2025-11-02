import { GameCanvas } from "@/components/GameCanvas";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Update page title
    document.title = "Super Modi - Browser Platformer Game";
  }, []);

  return (
    <div 
      className="min-h-screen w-full bg-gradient-to-b from-background to-game-sky flex items-center justify-center" 
      style={{ 
        margin: 0, 
        padding: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      <GameCanvas />
    </div>
  );
};

export default Index;
