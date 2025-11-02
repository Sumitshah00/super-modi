import { useIsMobile } from "../hooks/use-mobile";

interface GameUIProps {
  score: number;
  level: number;
  totalLevels: number;
}

export const GameUI = ({ score, level, totalLevels }: GameUIProps) => {
  const isMobile = useIsMobile();
  
  return (
    <div className={`absolute ${isMobile ? 'top-2 left-2 right-2' : 'top-4 left-4 right-4'} flex justify-between items-start pointer-events-none z-20`}>
      <div className={`bg-background/90 backdrop-blur-sm ${isMobile ? 'px-2 py-1' : 'px-4 py-2'} rounded-lg border-2 border-primary shadow-lg`}>
        <div className={`${isMobile ? 'text-xs' : 'text-sm'} text-muted-foreground`}>Score</div>
        <div className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold text-accent`}>{score}</div>
      </div>
      
      <div className={`bg-background/90 backdrop-blur-sm ${isMobile ? 'px-2 py-1' : 'px-4 py-2'} rounded-lg border-2 border-primary shadow-lg`}>
        <div className={`${isMobile ? 'text-xs' : 'text-sm'} text-muted-foreground`}>Level</div>
        <div className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold text-primary`}>
          {level} / {totalLevels}
        </div>
      </div>
    </div>
  );
};
