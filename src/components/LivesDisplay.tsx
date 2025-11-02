import { useIsMobile } from "../hooks/use-mobile";

interface LivesDisplayProps {
  lives: number;
  maxLives: number;
}

export const LivesDisplay = ({ lives, maxLives }: LivesDisplayProps) => {
  const isMobile = useIsMobile();
  
  return (
    <div className={`flex items-center ${isMobile ? 'gap-0.5' : 'gap-1'}`}>
      {Array.from({ length: maxLives }).map((_, index) => (
        <span
          key={index}
          className={`${isMobile ? 'text-lg' : 'text-2xl'} transition-all ${
            index < lives 
              ? 'opacity-100 scale-100' 
              : 'opacity-30 scale-75 grayscale'
          }`}
        >
          ❤️
        </span>
      ))}
    </div>
  );
};
