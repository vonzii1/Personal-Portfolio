'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const ThemeLoader = () => {
  const { resolvedTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [videoSource, setVideoSource] = useState('');

  // Update video source when theme changes
  useEffect(() => {
    if (resolvedTheme) {
      setVideoSource(
        resolvedTheme === 'dark' 
          ? '/loaders/loader-dark.mp4'
          : '/loaders/loader-light.mp4'
      );
    }
  }, [resolvedTheme]);

  // Set mounted state after initial render
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !videoSource) {
    return null;
  }

  const isDark = resolvedTheme === 'dark';
  
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      <div className="relative">
        <video 
          key={videoSource}
          autoPlay 
          loop 
          muted 
          playsInline
          className="h-16 w-auto"
          style={{
            backgroundColor: 'transparent',
            objectFit: 'contain',
            display: 'block'
          }}
        >
          <source src={videoSource} type="video/mp4" />
        </video>
      </div>
    </div>
  );
};

export default ThemeLoader;
