import React from 'react';

const certifications = [
  {
    provider: 'IMMAP Academy',
    name: 'CDM Digital Marketing Fundamentals'
  },
  {
    provider: 'Udemy',
    name: 'Java 17 Masterclass, Microsoft Excel, CSS, JavaScript & Python, React Native'
  },
  {
    provider: 'Microsoft Learn',
    name: 'Power BI Desktop, RAG-based Copilot Solutions, Azure AI Studio, Microsoft Copilot Studio, Generative AI'
  },
  {
    provider: 'AWS Academy',
    name: 'Cloud Foundations'
  },
  {
    provider: 'Cisco Networking Academy',
    name: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    date: '2020'
  }
];

const Certifications = () => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-semibold mb-8" style={{ opacity: 1, transform: 'none' }}>Certifications & Training</h2>
      <div className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
        
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="group p-5 rounded-xl bg-background/30 dark:bg-background/20 
              hover:bg-primary/5 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-text-secondary/90 mt-1">{cert.provider}</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center 
                group-hover:bg-primary/20 transition-colors">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              {cert.date && (
                <div className="flex items-center mt-3 pt-3">
                  <svg className="w-4 h-4 text-text-secondary/70 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-xs text-text-secondary/70">{cert.date}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
  );
};

export default Certifications;
