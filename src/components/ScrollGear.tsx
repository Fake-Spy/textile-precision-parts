import { useEffect, useState, useRef } from 'react';
import { useGearScroll } from '@/hooks/useGearScroll';

const ScrollGear = () => {
  const [isVisible, setIsVisible] = useState(true);
  const gearRef = useRef<HTMLDivElement>(null);
  const {
    scrollY,
    isDragging,
    gearRotation,
    handleGearStart,
    handleGearMove,
    handleGearEnd,
  } = useGearScroll();

  useEffect(() => {
    setIsVisible(true); // Always visible now since it's the main scroll control
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!gearRef.current) return;
    
    const rect = gearRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    handleGearStart(e.clientX, e.clientY, centerX, centerY);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !gearRef.current) return;
    
    const rect = gearRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    handleGearMove(e.clientX, e.clientY, centerX, centerY);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    if (!gearRef.current || !e.touches[0]) return;
    
    const rect = gearRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    handleGearStart(e.touches[0].clientX, e.touches[0].clientY, centerX, centerY);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging || !gearRef.current || !e.touches[0]) return;
    e.preventDefault();
    
    const rect = gearRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    handleGearMove(e.touches[0].clientX, e.touches[0].clientY, centerX, centerY);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleGearEnd);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleGearEnd);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleGearEnd);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleGearEnd);
      };
    }
  }, [isDragging, handleGearMove, handleGearEnd]);

  return (
    <div 
      className={`fixed right-8 top-1/2 -translate-y-1/2 z-40 transition-all duration-300 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
      }`}
    >
      <div className="flex flex-col items-center gap-2">
        <div className="text-xs text-muted-foreground font-medium">SCROLL</div>
        <div 
          ref={gearRef}
          className={`w-20 h-20 relative cursor-grab select-none transition-all duration-200 ${
            isDragging ? 'cursor-grabbing scale-110' : 'hover:scale-105'
          }`}
          style={{ transform: `rotate(${gearRotation}deg)` }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
        >
          <svg
            viewBox="0 0 100 100"
            className={`w-full h-full drop-shadow-lg transition-all duration-200 ${
              isDragging ? 'drop-shadow-xl' : ''
            }`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer gear circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="url(#gearGradient)"
              stroke="hsl(var(--luxury))"
              strokeWidth="2"
            />
            
            {/* Gear teeth */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30) * (Math.PI / 180);
              const x1 = 50 + Math.cos(angle) * 40;
              const y1 = 50 + Math.sin(angle) * 40;
              const x2 = 50 + Math.cos(angle) * 48;
              const y2 = 50 + Math.sin(angle) * 48;
              
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="hsl(var(--luxury))"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              );
            })}
            
            {/* Inner circle */}
            <circle
              cx="50"
              cy="50"
              r="15"
              fill="hsl(var(--background))"
              stroke="hsl(var(--luxury))"
              strokeWidth="2"
            />
            
            {/* Center hole */}
            <circle
              cx="50"
              cy="50"
              r="8"
              fill="none"
              stroke="hsl(var(--luxury))"
              strokeWidth="2"
            />
            
            {/* Gradient definition */}
            <defs>
              <linearGradient id="gearGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--luxury) / 0.1)" />
                <stop offset="50%" stopColor="hsl(var(--luxury) / 0.3)" />
                <stop offset="100%" stopColor="hsl(var(--luxury) / 0.1)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="text-xs text-muted-foreground">
          {scrollY > 0 && (
            <span className="opacity-60">
              {Math.round((scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScrollGear;