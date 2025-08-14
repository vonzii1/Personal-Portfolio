'use client';

import Link from 'next/link';
import { SiFacebook, SiInstagram, SiGithub } from 'react-icons/si';

export default function Footer() {
  return (
    <footer className="mt-16 mb-8 mx-4">
      <div className="container mx-auto bg-card/50 backdrop-blur-lg rounded-2xl shadow-lg px-8 py-8">
        <div className="flex flex-col gap-8 max-w-4xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap gap-6 text-text-secondary items-center">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <Link href="/about" className="hover:text-primary transition-colors">About</Link>
              <Link href="/projects" className="hover:text-primary transition-colors">Projects</Link>
              <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            </div>
            
            <div className="flex gap-6 text-text-secondary text-2xl">
              <a href="https://www.facebook.com/vonne.pediengco.3/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SiFacebook /></a>
              <a href="https://www.instagram.com/super_mariooovon/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SiInstagram /></a>
              <a href="https://github.com/Vonzxii" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SiGithub /></a>
            </div>
          </div>
          
          <div className="text-text-secondary text-sm">
            <p>&copy; {new Date().getFullYear()} Vonne. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
