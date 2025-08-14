import React from 'react';
import { FaJava, FaWindows, FaMobileAlt } from 'react-icons/fa';
import { 
  SiHtml5, SiCss3, SiJavascript, SiPython, SiDjango, 
  SiMongodb, SiTableau, SiGoogle, SiCanva, SiAdobephotoshop, 
  SiFigma, SiPostman, SiLinux
} from 'react-icons/si';
import { BsMicrosoft } from 'react-icons/bs';
import { VscGithub, VscTerminalLinux, VscJson } from 'react-icons/vsc';

type SkillItem = {
  name: string;
  icon: React.ReactNode;
  years?: number;
};

type SkillCategory = {
  category: string;
  items: SkillItem[];
};

// Icon mapping for consistent styling
const iconProps = { className: "w-5 h-5" };

const Skills = () => {
  const skills: SkillCategory[] = [
    {
      category: 'Programming Languages',
      items: [
        { name: 'Java', icon: <FaJava {...iconProps} />, years: 3 },
        { name: 'Python', icon: <SiPython {...iconProps} />, years: 3 },
        { name: 'JavaScript', icon: <SiJavascript {...iconProps} />, years: 3 },
        { name: 'HTML5', icon: <SiHtml5 {...iconProps} />, years: 3 },
        { name: 'CSS3', icon: <SiCss3 {...iconProps} />, years: 3 },
      ],
    },
    {
      category: 'Operating Systems',
      items: [
        { name: 'Windows', icon: <FaWindows {...iconProps} />, years: 5 },
        { name: 'Linux', icon: <VscTerminalLinux {...iconProps} />, years: 3 },
        { name: 'Android', icon: <FaMobileAlt {...iconProps} />, years: 3 },
      ],
    },
    {
      category: 'Tools & Frameworks',
      items: [
        { name: 'Microsoft Office', icon: <BsMicrosoft {...iconProps} /> },
        { name: 'Google Suite', icon: <SiGoogle {...iconProps} /> },
        { name: 'Canva', icon: <SiCanva {...iconProps} /> },
        { name: 'Photoshop', icon: <SiAdobephotoshop {...iconProps} /> },
        { name: 'Figma', icon: <SiFigma {...iconProps} /> },
        { name: 'Django', icon: <SiDjango {...iconProps} /> },
        { name: 'MongoDB', icon: <SiMongodb {...iconProps} /> },
        { name: 'Tableau', icon: <SiTableau {...iconProps} /> },
        { name: 'VS Code', icon: <VscJson {...iconProps} /> },
        { name: 'GitHub', icon: <VscGithub {...iconProps} /> },
        { name: 'Postman', icon: <SiPostman {...iconProps} /> },
      ],
    }
  ];

  return (
    <div className="space-y-12">
      {skills.map((section) => (
        <div key={section.category} className="bg-background/30 dark:bg-background/20 p-6 rounded-2xl backdrop-blur-sm">
          <h3 className="text-xl font-semibold text-foreground mb-4">{section.category}</h3>
          <div className="flex flex-wrap gap-3">
            {section.items.map((skill) => (
              <div 
                key={skill.name} 
                className="group relative overflow-hidden px-4 py-2 rounded-full 
                bg-background/50 dark:bg-background/60 hover:bg-primary/10 dark:hover:bg-primary/20 
                transition-all duration-300 hover:shadow-md hover:scale-105"
              >
                <div className="flex items-center space-x-2">
                  <div className="flex-shrink-0 text-foreground/80 group-hover:text-primary transition-colors">
                    {React.cloneElement(skill.icon as React.ReactElement, {
                      ...iconProps,
                      className: `${iconProps.className} transition-transform group-hover:scale-110`
                    })}
                  </div>
                  <h4 className="text-sm font-medium text-foreground/90 group-hover:text-primary transition-colors">
                    {skill.name}
                  </h4>
                </div>
                {skill.years && (
                  <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-primary/20 scale-x-0 group-hover:scale-x-100 
                  transition-transform duration-300 origin-left"></div>
                )}
                {skill.years && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[10px] font-medium 
                  text-primary bg-primary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {skill.years} year{skill.years > 1 ? 's' : ''}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skills;
