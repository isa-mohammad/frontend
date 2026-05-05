import React, { useEffect, useState } from 'react';
import { useThrottle } from '../../hooks/useThrottle';

const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    setScrollProgress(progress);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Throttle the progress value so we don't trigger re-renders 60+ times per second
  const throttledProgress = useThrottle(scrollProgress, 50);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-100 bg-slate-900/50">
      <div
        className="h-full bg-linear-to-r from-primary-600 via-primary-400 to-primary-600 transition-all duration-150 ease-out shadow-[0_0_10px_rgba(37,99,235,0.5)]"
        style={{ width: `${throttledProgress}%` }}
      />
    </div>
  );
};

export default ScrollProgress;
