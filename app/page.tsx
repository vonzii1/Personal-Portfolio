'use client';

import dynamic from 'next/dynamic';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Experience from '../components/about/Experience';
import Projects from '../components/about/Projects';
import Certifications from '../components/about/Certifications';

// Dynamic imports
const Typewriter = dynamic(() => import('../components/Typewriter'), { ssr: false });
const TechStackCarousel = dynamic(() => import('../components/home/TechStackCarousel'), { ssr: false });

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-text">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 pt-32 pb-16 max-w-6xl">
        {/* Hero Section */}
        <section className="relative mb-24 group">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 group-hover:opacity-80 transition-opacity duration-500"></div>
          <div className="relative">
            <h1 className="text-2xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text">
              I'm Vonne! Full-Stack Developer 
            </h1>
            <p className="text-2xl md:text-4xl font-bold mb-4">
              I build <Typewriter /> using
            </p>
            <p className="text-2xl md:text-4xl font-bold mb-6">
              <span className="text-primary">React</span>.
            </p>
            <p className="text-text-secondary/80 text-lg max-w-2xl">
              Bacolod City, Philippines • UTC/GMT +8
            </p>
          </div>
        </section>

        {/* Tech Stack & Tools */}
        <TechStackCarousel />

        {/* Work Experience */}
        <section className="mb-16 group/exp">
          <Experience />
        </section>

        {/* Projects Section */}
        <section className="mb-16 group/projects">
          <Projects />
        </section>

        {/* Certifications Section */}
        <section className="mb-16 group/certs">
          <Certifications />
        </section>
      </main>

      <Footer />
    </div>
  );
}

