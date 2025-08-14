import React from 'react';
import Link from 'next/link';
import { projects } from '../../data/projects';

const Projects = () => {
  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text flex items-center">
          <span className="text-center text-3xl font-semibold" style={{ opacity: 1, transform: 'none' }}>Projects</span> 
        </h2>
        <Link 
          href="/projects" 
          className="text-primary hover:underline text-sm font-medium flex items-center"
        >
          View All Projects <span className="ml-1">→</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-semibold text-text mb-3">{project.title}</h3>
            <p className="text-text-secondary mb-4">{project.description}</p>
            <ul className="space-y-2">
              {project.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span className="text-text-secondary text-sm">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
