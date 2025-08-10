import { useEffect, useState } from 'react';

const ScrollGear = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setIsVisible(currentScrollY > 200);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rotation = scrollY * 0.2; // Adjust speed of rotation

  return (
    <div 
      className={`fixed right-8 top-1/2 -translate-y-1/2 z-40 transition-all duration-500 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
      }`}
    >
      <div 
        className="w-16 h-16 relative"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-lg"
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
    </div>
  );
};

export default ScrollGear;