import { ChevronLeft, ChevronRight, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

interface MobileControlsProps {
  onLeft: (pressed: boolean) => void;
  onRight: (pressed: boolean) => void;
  onJump: (pressed: boolean) => void;
}

export const MobileControls = ({ onLeft, onRight, onJump }: MobileControlsProps) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile or has touch capability
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isTouchDevice || isSmallScreen);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isMobile) return null;

  const handleTouchStart = (callback: (pressed: boolean) => void) => (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    callback(true);
  };

  const handleTouchEnd = (callback: (pressed: boolean) => void) => (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    callback(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none touch-none">
      <div className="relative h-32 max-w-screen-xl mx-auto px-3 pb-3">
        {/* Left side - Movement buttons */}
        <div className="absolute bottom-3 left-3 flex gap-3 pointer-events-auto">
          <button
            onTouchStart={handleTouchStart(onLeft)}
            onTouchEnd={handleTouchEnd(onLeft)}
            onMouseDown={handleTouchStart(onLeft)}
            onMouseUp={handleTouchEnd(onLeft)}
            onMouseLeave={handleTouchEnd(onLeft)}
            className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/90 active:bg-primary text-white rounded-full shadow-xl flex items-center justify-center transition-all active:scale-90 touch-manipulation"
            style={{ touchAction: 'manipulation' }}
          >
            <ChevronLeft size={28} strokeWidth={3} className="sm:w-8 sm:h-8" />
          </button>
          <button
            onTouchStart={handleTouchStart(onRight)}
            onTouchEnd={handleTouchEnd(onRight)}
            onMouseDown={handleTouchStart(onRight)}
            onMouseUp={handleTouchEnd(onRight)}
            onMouseLeave={handleTouchEnd(onRight)}
            className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/90 active:bg-primary text-white rounded-full shadow-xl flex items-center justify-center transition-all active:scale-90 touch-manipulation"
            style={{ touchAction: 'manipulation' }}
          >
            <ChevronRight size={28} strokeWidth={3} className="sm:w-8 sm:h-8" />
          </button>
        </div>

        {/* Right side - Jump button */}
        <div className="absolute bottom-3 right-3 pointer-events-auto">
          <button
            onTouchStart={handleTouchStart(onJump)}
            onTouchEnd={handleTouchEnd(onJump)}
            onMouseDown={handleTouchStart(onJump)}
            onMouseUp={handleTouchEnd(onJump)}
            onMouseLeave={handleTouchEnd(onJump)}
            className="w-16 h-16 sm:w-20 sm:h-20 bg-green-500/90 active:bg-green-500 text-white rounded-full shadow-xl flex items-center justify-center transition-all active:scale-90 touch-manipulation"
            style={{ touchAction: 'manipulation' }}
          >
            <ArrowUp size={32} strokeWidth={3} className="sm:w-10 sm:h-10" />
          </button>
        </div>
      </div>
    </div>
  );
};
