import { Button } from "./ui/button";
import logo from "../assets/logo.png";
import { useIsMobile } from "../hooks/use-mobile";

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen = ({ onStart }: StartScreenProps) => {
  const isMobile = useIsMobile();
  
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm rounded-lg px-4">
      <img src={logo} alt="Super Modi" className={`w-full ${isMobile ? 'max-w-xs mb-4' : 'max-w-md mb-8'} animate-fade-in`} />
      
      <div className={`${isMobile ? 'space-y-4 w-full' : 'space-y-6 w-full max-w-md'} animate-scale-in flex flex-col items-center justify-center`}>
        <Button
          onClick={onStart}
          variant="game"
          size={isMobile ? "default" : "lg"}
          className={`${isMobile ? 'text-base px-8 py-4 w-full' : 'text-xl px-12 py-6 mx-auto'}`}
        >
          Play Game
        </Button>
        
        <div className={`text-center ${isMobile ? 'space-y-1 text-xs' : 'space-y-2 text-sm'} text-muted-foreground`}>
          <p className={isMobile ? 'text-xs' : 'text-sm'}>Controls:</p>
          <div className={`flex ${isMobile ? 'gap-2' : 'gap-4'} justify-center items-center`}>
            <span className={`${isMobile ? 'px-2 py-0.5 text-xs' : 'px-3 py-1'} bg-muted rounded`}>← →</span>
            <span>Move</span>
          </div>
          <div className={`flex ${isMobile ? 'gap-2' : 'gap-4'} justify-center items-center`}>
            <span className={`${isMobile ? 'px-2 py-0.5 text-xs' : 'px-3 py-1'} bg-muted rounded`}>{isMobile ? '🔄' : 'Space'}</span>
            <span>Jump</span>
          </div>
        </div>
        
        {/* Developer Credit */}
        <div className={`${isMobile ? 'mt-4' : 'mt-8'} text-center space-y-1`}>
          <p className={`${isMobile ? 'text-xs' : 'text-sm'} text-muted-foreground/80`}>
            Dev = <span className="font-semibold text-primary">Sumit Shah</span>
          </p>
          <p className={`${isMobile ? 'text-[10px]' : 'text-xs'} text-muted-foreground/60 italic`}>
            Made for fun 🎮
          </p>
        </div>
      </div>
    </div>
  );
};
