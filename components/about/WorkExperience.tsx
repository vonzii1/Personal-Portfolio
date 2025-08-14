import React from 'react';

type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  responsibilities: string[];
  tools: string[];
};

const WorkExperience = () => {
  const experiences: ExperienceItem[] = [
    {
      title: 'Assistant Editor-in-Chief',
      company: 'The Digital Fort',
      period: 'May 2025 – Present',
      responsibilities: [
        'Lead editorial strategy and maintain quality standards for the publication.',
        'Manage the design and content creation process, ensuring alignment with brand identity.',
        'Oversee proofreading, revisions, and final approval of content.',
        'Coordinate with the team to ensure deadlines and engagement goals are met.'
      ],
      tools: ['Canva', 'Google Suite', 'Microsoft Office']
    },
    {
      title: 'Managing Editor',
      company: 'The Digital Fort',
      period: 'Aug 2023 – Apr 2025',
      responsibilities: [
        'Directed the editorial workflow, assigning tasks and approving final outputs.',
        'Developed and enforced publication standards for both digital and print formats.',
        'Managed the team\'s social media strategy to boost readership and engagement.'
      ],
      tools: ['Canva', 'Google Suite', 'Microsoft Office']
    },
    {
      title: 'Editor-in-Chief',
      company: 'The Digital Fort',
      period: 'Nov 2022 – Jul 2023',
      responsibilities: [
        'Spearheaded publication direction, from concept ideation to final release.',
        'Maintained consistency in branding, design, and editorial quality across issues.',
        'Increased audience reach through strategic social media campaigns.'
      ],
      tools: ['Canva', 'Google Suite', 'Microsoft Office']
    },
    {
      title: 'Website Designer',
      company: 'Art Studio Por Juan Pablo, Bacolod City',
      period: 'Sep 2023',
      responsibilities: [
        'Designed and implemented visually appealing websites based on client requirements.',
        'Created original written content for web pages.',
        'Ensured cross-device compatibility through responsive testing.'
      ],
      tools: ['Canva']
    },
    {
      title: 'Website Designer',
      company: 'ITask Business Consultancy, Bacolod City',
      period: 'Oct 2023',
      responsibilities: [
        'Developed professional websites tailored to client branding and business goals.',
        'Produced website copy optimized for readability and engagement.',
        'Tested layouts for desktop and mobile optimization.'
      ],
      tools: ['Squarespace']
    }
  ];

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-semibold mb-8" style={{ opacity: 1, transform: 'none' }}>Work Experience</h2>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div key={index} className="bg-background/30 dark:bg-background/20 p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px]">
            <div className="flex flex-col md:flex-row md:items-start">
              <div className="md:w-1/3 mb-4 md:mb-0">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {exp.title}
                </h3>
                <p className="text-text-secondary/90">
                  {exp.company}
                </p>
                <p className="text-sm text-text-secondary/70 mt-1">
                  {exp.period}
                </p>
              </div>
              <div className="md:w-2/3">
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, i) => (
                    <li 
                      key={i} 
                      className="flex items-start text-text-secondary/90 group-hover:translate-x-1 transition-transform duration-200"
                    >
                      <span className="text-primary mr-2">•</span>
                      {responsibility}
                    </li>
                  ))}
                </ul>
                {exp.tools.length > 0 && (
                  <div className="mt-4 pt-4">
                    <h4 className="text-sm font-medium text-foreground/80 mb-2">Tools Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.tools.map((tool, i) => (
                        <span 
                          key={i} 
                          className="px-3 py-1 text-xs rounded-full bg-background/50 dark:bg-background/60 text-text-secondary/90"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkExperience;
