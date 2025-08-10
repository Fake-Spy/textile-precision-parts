import { useEffect, useState, useRef } from 'react';
import { useGearScroll } from '@/hooks/useGearScroll';

const ScrollGear = () => {
  const gearRef = useRef<HTMLDivElement>(null);
  const {
    scrollY,
    isDragging,
    gearRotation,
    handleGearStart,
    handleGearMove,
    handleGearEnd,
  } = useGearScroll();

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

  const scrollProgress = Math.round((scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)) * 100);

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4">
      {/* Scroll Progress Bar */}
      <div className="flex flex-col items-center gap-2 mb-4">
        <div className="text-xs font-medium text-luxury rotate-90 whitespace-nowrap origin-center">
          SCROLL
        </div>
        <div className="w-1 h-32 bg-border rounded-full overflow-hidden">
          <div 
            className="w-full bg-gradient-luxury transition-all duration-300 ease-out"
            style={{ height: `${scrollProgress}%` }}
          />
        </div>
        <div className="text-xs text-muted-foreground font-medium">
          {scrollProgress}%
        </div>
      </div>

      {/* Interactive Gear */}
      <div 
        ref={gearRef}
        className={`w-24 h-24 relative cursor-grab select-none transition-all duration-200 ${
          isDragging ? 'cursor-grabbing scale-110' : 'hover:scale-105'
        }`}
        style={{ 
          transform: `rotate(${gearRotation}deg) ${isDragging ? 'scale(1.1)' : ''}`,
          transition: isDragging ? 'none' : 'all 0.2s ease-out'
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <svg
          viewBox="0 0 100 100"
          className={`w-full h-full drop-shadow-luxury transition-all duration-200 ${
            isDragging ? 'drop-shadow-2xl' : 'drop-shadow-luxury'
          }`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer gear circle with shadow */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="url(#gearGradient)"
            stroke="hsl(var(--luxury))"
            strokeWidth="3"
            filter="url(#shadow)"
          />
          
          {/* Gear teeth */}
          {[...Array(16)].map((_, i) => {
            const angle = (i * 22.5) * (Math.PI / 180);
            const x1 = 50 + Math.cos(angle) * 38;
            const y1 = 50 + Math.sin(angle) * 38;
            const x2 = 50 + Math.cos(angle) * 46;
            const y2 = 50 + Math.sin(angle) * 46;
            
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="hsl(var(--luxury))"
                strokeWidth="4"
                strokeLinecap="round"
              />
            );
          })}
          
          {/* Inner circle */}
          <circle
            cx="50"
            cy="50"
            r="18"
            fill="hsl(var(--background))"
            stroke="hsl(var(--luxury))"
            strokeWidth="3"
          />
          
          {/* Center indicator lines */}
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45) * (Math.PI / 180);
            const x1 = 50 + Math.cos(angle) * 12;
            const y1 = 50 + Math.sin(angle) * 12;
            const x2 = 50 + Math.cos(angle) * 16;
            const y2 = 50 + Math.sin(angle) * 16;
            
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="hsl(var(--luxury))"
                strokeWidth="2"
                strokeLinecap="round"
              />
            );
          })}
          
          {/* Center dot */}
          <circle
            cx="50"
            cy="50"
            r="4"
            fill="hsl(var(--luxury))"
          />
          
          {/* Gradient and shadow definitions */}
          <defs>
            <linearGradient id="gearGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--luxury) / 0.2)" />
              <stop offset="50%" stopColor="hsl(var(--luxury) / 0.4)" />
              <stop offset="100%" stopColor="hsl(var(--luxury) / 0.2)" />
            </linearGradient>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="hsl(var(--luxury) / 0.3)"/>
            </filter>
          </defs>
        </svg>
      </div>
      
      {/* Instructions */}
      <div className="text-center">
        <div className="text-xs text-muted-foreground font-medium mb-1">
          DRAG TO SCROLL
        </div>
        <div className="text-xs text-luxury opacity-60">
          {isDragging ? 'Scrolling...' : 'Rotate gear'}
        </div>
      </div>
    </div>
  );
};

export default ScrollGear;