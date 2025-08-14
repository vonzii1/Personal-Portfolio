'use client';

import { useState, useEffect } from 'react';
import { ThemeProvider } from './ThemeProvider';
import dynamic from 'next/dynamic';

// Dynamically import ThemeLoader with no SSR
const ThemeLoader = dynamic(() => import('./ui/theme-loader'), {
  ssr: false,
});

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // Show loader for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      {loading && <ThemeLoader />}
      <div className={`max-w-5xl mx-auto transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {children}
      </div>
    </ThemeProvider>
  );
}
