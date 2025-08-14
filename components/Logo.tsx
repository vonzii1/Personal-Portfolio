'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export default function Logo({ size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-24 w-24',
    xl: 'h-32 w-32',
    '2xl': 'h-40 w-40',
  };
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className={`${sizeClasses[size]} bg-gray-200 rounded-full animate-pulse`} />;
  }

  if (hasError) {
    return (
      <div className={`${sizeClasses[size]} bg-primary rounded-full flex items-center justify-center text-white font-bold`}>
        V
      </div>
    );
  }

  const logoPath = theme === 'dark' ? '/logo-dark.png' : '/logo-light.png';
  const fullPath = `${window.location.origin}${logoPath}`;
  
  console.log('Loading logo from:', fullPath);

  return (
    <div className={`${sizeClasses[size]} flex items-center justify-center`}>
      <img 
        src={logoPath} 
        alt="Vonne's Portfolio Logo" 
        className="h-full w-auto max-h-full"
        onError={() => {
          console.error('Failed to load logo:', logoPath);
          setHasError(true);
        }}
      />
    </div>
  );
}
