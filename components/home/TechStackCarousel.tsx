'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { 
  SiReact, SiNextdotjs, SiTailwindcss, SiTypescript, 
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql,
  SiGit, SiGithub, SiFigma, SiAdobephotoshop,
  SiLinux, SiCanva, SiApple
} from 'react-icons/si';
import { FaWindows, FaMicrosoft } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

const techStack = [
  { icon: <SiReact className="w-12 h-12 text-[#61DAFB]"/>, name: 'React' },
  { icon: <SiNextdotjs className="w-12 h-12 text-black dark:text-white"/>, name: 'Next.js' },
  { icon: <SiTailwindcss className="w-12 h-12 text-[#06B6D4]"/>, name: 'Tailwind CSS' },
  { icon: <SiTypescript className="w-12 h-12 text-[#3178C6]"/>, name: 'TypeScript' },
  { icon: <SiNodedotjs className="w-12 h-12 text-[#339933]"/>, name: 'Node.js' },
  { icon: <SiExpress className="w-12 h-12 text-black dark:text-white"/>, name: 'Express' },
  { icon: <SiMongodb className="w-12 h-12 text-[#47A248]"/>, name: 'MongoDB' },
  { icon: <SiPostgresql className="w-12 h-12 text-[#4169E1]"/>, name: 'PostgreSQL' },
];

const software = [
  { icon: <SiGit className="w-10 h-10 text-[#F05032]"/>, name: 'Git' },
  { icon: <SiGithub className="w-10 h-10 text-black dark:text-white"/>, name: 'GitHub' },
  { icon: <VscVscode className="w-10 h-10 text-[#007ACC]" />, name: 'VS Code' },
  { icon: <SiFigma className="w-10 h-10 text-[#F24E1E]"/>, name: 'Figma' },
  { icon: <SiAdobephotoshop className="w-10 h-10 text-[#31A8FF]"/>, name: 'Photoshop' },
  { icon: <FaMicrosoft className="w-10 h-10 text-[#D83B01]" />, name: 'Office 365' },
  { icon: <SiCanva className="w-10 h-10 text-[#00C4CC]"/>, name: 'Canva' },
  { icon: <FaWindows className="w-10 h-10 text-[#0078D6]" />, name: 'Windows' },
  { icon: <SiLinux className="w-10 h-10 text-black dark:text-white"/>, name: 'Linux' },
  { icon: <SiApple className="w-10 h-10 text-black dark:text-white" />, name: 'macOS' },
];

const TechStackCarousel = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 10,
        delay: i * 0.1
      }
    })
  };

  return (
    <section className="py-12 group">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-3xl font-semibold" style={{ opacity: 1, transform: 'none' }}>
            Tech Stack & Tools
          </h2>
        </div>

        <div className="mb-16">
          <h3 className="text-xl font-semibold mb-6">Development Stack</h3>
          <div className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <motion.div 
              ref={ref}
              className="flex flex-wrap justify-center gap-4"
              variants={container}
              initial="hidden"
              animate={controls}
            >
              {techStack.map((tech, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/30 hover:border-primary/30 hover:bg-card/70 transition-all duration-300 group/tech"
                  variants={item}
                  custom={index}
                  whileHover={{ y: -3 }}
                >
                  <div className="flex-shrink-0">
                    {tech.icon}
                  </div>
                  <span className="text-sm font-medium text-text-secondary group-hover/tech:text-foreground transition-colors duration-300">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow mb-16">
          <h3 className="text-xl font-semibold mb-6">Software & Tools</h3>
          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            variants={container}
          >
            {software.map((tool, index) => (
              <motion.div 
                key={index} 
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/30 hover:border-primary/30 hover:bg-card/70 transition-all duration-300 group/tool"
                variants={item}
                custom={index + techStack.length}
                whileHover={{ y: -3 }}
              >
                <div className="group-hover/tool:scale-110 transition-transform duration-300">
                  {tool.icon}
                </div>
                <span className="text-sm font-medium text-text-secondary group-hover/tool:text-foreground transition-colors duration-300">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default TechStackCarousel;
