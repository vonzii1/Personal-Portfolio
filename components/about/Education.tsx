import React from 'react';

type EducationItem = {
  degree: string;
  institution: string;
  year: string;
  description: string;
  awards?: string[];
};

const Education = () => {
  const education: EducationItem[] = [
    {
      degree: 'Bachelor of Science in Information Technology',
      institution: 'Mapua Malayan Digital College',
      year: '2022 - Present',
      description: 'Major in Software Development',
      awards: [
        '100% Full-Ride Provincial Scholar (Negros Occidental)'
      ]
    }
  ];

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-semibold mb-8" style={{ opacity: 1, transform: 'none' }}>Education</h2>
      <div className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
        {education.map((edu, index) => (
          <div 
            key={index} 
            className="group bg-background/30 dark:bg-background/20 p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {edu.degree}
                </h3>
                <p className="text-text-secondary/90 mt-1">{edu.institution}</p>
                <p className="text-sm text-text-secondary/70 mt-1">{edu.year}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
            
            {edu.awards && edu.awards.length > 0 && (
              <div className="mt-6 pt-4">
                <h4 className="text-sm font-medium text-foreground/90 mb-3 flex items-center">
                  <span className="w-1 h-4 bg-primary rounded-full mr-2"></span>
                  Awards & Achievements
                </h4>
                <ul className="space-y-2.5">
                  {edu.awards.map((award, i) => (
                    <li key={i} className="flex items-start group-hover:translate-x-1 transition-transform duration-200">
                      <span className="text-primary mr-2.5 mt-1">•</span>
                      <span className="text-sm text-text-secondary/90">{award}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
