'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import Logo from './Logo';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  isActive: boolean;
  onClick?: () => void;
}

const NavLink = ({ href, children, isActive, onClick }: NavLinkProps) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative px-4 py-3 text-sm font-medium transition-colors ${
        isActive 
          ? 'text-foreground font-semibold' 
          : 'text-foreground/60 hover:text-foreground/90'
      }`}
    >
      {children}
      <span 
        className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-500 via-red-400 to-red-500 transition-all duration-300 ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
      ></span>
    </Link>
  );
};

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  // Check if current path matches the link
  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  return (
    <header className="fixed top-6 left-4 right-4 z-50">
      <nav className="max-w-7xl mx-auto">
        <div className="flex items-center h-16 bg-background/80 backdrop-blur-lg rounded-full shadow-lg px-6">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center h-full ml-4">
            <Link href="/" className="flex items-center h-20">
              <Logo size="2xl" />
            </Link>
          </div>
          
          {/* Navigation Links and Theme Toggle */}
          <div className="flex-1 flex items-center justify-end ml-6">
            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <div key={link.name} className="relative">
                  <NavLink
                    href={link.href}
                    isActive={isActive(link.href)}
                  >
                    {link.name}
                  </NavLink>
                </div>
              ))}

              {/* Theme toggle */}
              <div className="flex items-center">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full text-foreground/70 hover:bg-accent hover:text-foreground transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <FiSun className="h-5 w-5" />
                  ) : (
                    <FiMoon className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center ml-auto">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-3 rounded-full text-foreground/70 hover:bg-accent hover:text-foreground focus:outline-none transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <FiX className="block h-7 w-7" />
              ) : (
                <FiMenu className="block h-7 w-7" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg rounded-2xl shadow-xl mt-2 mx-2">
          <div className="py-2 space-y-1 px-2">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                <NavLink
                  href={link.href}
                  isActive={isActive(link.href)}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              </div>
            ))}
            <button
              onClick={() => {
                toggleTheme();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center px-3 py-2 rounded-md text-base font-medium text-foreground/90 hover:bg-accent/50 hover:text-foreground transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <FiSun className="mr-2 h-4 w-4" />
                  Light Mode
                </>
              ) : (
                <>
                  <FiMoon className="mr-2 h-4 w-4" />
                  Dark Mode
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
