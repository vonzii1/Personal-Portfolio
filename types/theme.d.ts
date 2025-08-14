import 'next-themes';

declare module 'next-themes' {
  interface ThemeProviderProps {
    children: React.ReactNode;
    defaultTheme?: 'light' | 'dark' | 'system';
    storageKey?: string;
  }
  
  interface ThemeProvider {
    (props: ThemeProviderProps): JSX.Element;
  }
}

declare global {
  type Theme = 'light' | 'dark' | 'system';
}
