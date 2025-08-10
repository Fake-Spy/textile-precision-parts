import { useEffect, useState, useCallback } from 'react';

export const useGearScroll = () => {
  const [scrollY, setScrollY] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startAngle, setStartAngle] = useState(0);
  const [startScrollY, setStartScrollY] = useState(0);

  useEffect(() => {
    const updateMaxScroll = () => {
      setMaxScroll(document.documentElement.scrollHeight - window.innerHeight);
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    updateMaxScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateMaxScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateMaxScroll);
    };
  }, []);

  const getAngleFromEvent = useCallback((clientX: number, clientY: number, centerX: number, centerY: number) => {
    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;
    return Math.atan2(deltaY, deltaX);
  }, []);

  const handleGearStart = useCallback((clientX: number, clientY: number, centerX: number, centerY: number) => {
    setIsDragging(true);
    setStartAngle(getAngleFromEvent(clientX, clientY, centerX, centerY));
    setStartScrollY(window.scrollY);
  }, [getAngleFromEvent]);

  const handleGearMove = useCallback((clientX: number, clientY: number, centerX: number, centerY: number) => {
    if (!isDragging) return;

    const currentAngle = getAngleFromEvent(clientX, clientY, centerX, centerY);
    const angleDiff = currentAngle - startAngle;
    
    // Convert angle difference to scroll amount (adjust sensitivity)
    const scrollDelta = angleDiff * 300;
    const newScrollY = Math.max(0, Math.min(maxScroll, startScrollY + scrollDelta));
    
    window.scrollTo({ top: newScrollY, behavior: 'auto' });
  }, [isDragging, startAngle, startScrollY, maxScroll, getAngleFromEvent]);

  const handleGearEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Calculate gear rotation based on scroll position
  const gearRotation = maxScroll > 0 ? (scrollY / maxScroll) * 360 : 0;

  return {
    scrollY,
    maxScroll,
    isDragging,
    gearRotation,
    handleGearStart,
    handleGearMove,
    handleGearEnd,
  };
};