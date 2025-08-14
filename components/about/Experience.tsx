import React from 'react';

const experiences = [
  {
    role: 'Assistant Editor-in-Chief',
    company: 'The Digital Fort',
    duration: 'May 2025 – Present',
    description: [
      'Lead editorial strategy and maintain quality standards for the publication.',
      'Manage the design and content creation process, ensuring alignment with brand identity.',
      'Oversee proofreading, revisions, and final approval of content.',
      'Coordinate with the team to ensure deadlines and engagement goals are met.',
    ],
    tools: ['Canva', 'Google Suite', 'Microsoft Office']
  },
  {
    role: 'Managing Editor',
    company: 'The Digital Fort',
    duration: 'Aug 2023 – Apr 2025',
    description: [
      'Directed the editorial workflow, assigning tasks and approving final outputs.',
      'Developed and enforced publication standards for both digital and print formats.',
      'Managed the team’s social media strategy to boost readership and engagement.',
    ],
    tools: ['Canva', 'Google Suite', 'Microsoft Office']
  },
  {
    role: 'Editor-in-Chief',
    company: 'The Digital Fort',
    duration: 'Nov 2022 – Jul 2023',
    description: [
      'Spearheaded publication direction, from concept ideation to final release.',
      'Maintained consistency in branding, design, and editorial quality across issues.',
      'Increased audience reach through strategic social media campaigns.',
    ],
    tools: ['Canva', 'Google Suite', 'Microsoft Office']
  },
  {
    role: 'Website Designer',
    company: 'Art Studio Por Juan Pablo, Bacolod City',
    duration: 'Sep 2023',
    description: [
      'Designed and implemented visually appealing websites based on client requirements.',
      'Created original written content for web pages.',
      'Ensured cross-device compatibility through responsive testing.',
    ],
    tools: ['Canva']
  },
  {
    role: 'Website Designer',
    company: 'ITask Business Consultancy, Bacolod City',
    duration: 'Oct 2023',
    description: [
      'Developed professional websites tailored to client branding and business goals.',
      'Produced website copy optimized for readability and engagement.',
      'Tested layouts for desktop and mobile optimization.',
    ],
    tools: ['Squarespace']
  }
];

const Experience = () => {
  return (
    <section className="mb-12">
      <h2 className="text-3xl font-semibold mb-8" style={{ opacity: 1, transform: 'none' }}>Work Experience</h2>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div key={index} className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {exp.role}
                </h3>
                <p className="text-text-secondary/90">{exp.company}</p>
              </div>
              <span className="text-sm text-text-secondary/80 mt-1 md:mt-0">{exp.duration}</span>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-text-secondary/90 mb-4">
              {exp.description.map((item, i) => (
                <li key={i} className="group-hover:translate-x-1 transition-transform duration-200">
                  <span className="text-primary mr-2"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {exp.tools && (
              <div className="mt-4 pt-3">
                <div className="flex flex-wrap gap-2">
                  {exp.tools.map((tool, i) => (
                    <span 
                      key={i} 
                      className="text-xs px-3 py-1 rounded-full bg-background/50 dark:bg-background/60 text-text-secondary/90"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
