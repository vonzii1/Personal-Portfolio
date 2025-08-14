import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import dynamic from 'next/dynamic';
import TechStackCarousel from '../../components/home/TechStackCarousel';
// Icons are no longer needed as we've removed them from the UI

// Dynamically import components with no SSR
const Skills = dynamic(() => import('../../components/about/Skills'), { ssr: false });
const Education = dynamic(() => import('../../components/about/Education'), { ssr: false });
const Certifications = dynamic(() => import('../../components/about/Certifications'), { ssr: false });

const SectionContainer = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-16">
    <h2 className="text-3xl font-bold text-foreground mb-6">
      {title}
    </h2>
    <div className="relative">
      <div className="relative p-6 rounded-2xl bg-card/50 dark:bg-card/80 backdrop-blur-sm">
        {children}
      </div>
    </div>
  </section>
);

export default function AboutPage() {
  return (
    <div className="min-h-screen p-4 sm:p-8 md:px-12 max-w-7xl mx-auto bg-background text-text">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 pt-32 pb-16 max-w-6xl">
        <div className="mb-4">
          <h1 className="text-3xl font-semibold" style={{ opacity: 1, transform: 'none' }}>
            About Me
          </h1>
        </div>
        <div className="space-y-8">
          <div className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-text-secondary leading-relaxed">
              I aspire to work in a creative and dynamic environment where I can apply my expertise in computer systems, UI/UX design, and full-stack web development to deliver impactful, user-centered solutions. My professional focus is on producing innovative designs, optimizing user experiences, and achieving high levels of customer satisfaction.
            </p>
            
            <div className="mt-6 pt-6 border-t border-border/20">
              <h3 className="text-lg font-semibold text-foreground mb-4">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: 'English', level: 'Native' },
                  { name: 'Filipino', level: 'Native' }
                ].map((lang, index) => (
                  <div 
                    key={index}
                    className="px-4 py-2 bg-background/70 dark:bg-background/50 text-sm text-text-secondary rounded-lg border border-border/30 hover:border-primary/30 hover:bg-primary/5 hover:text-foreground transition-all duration-200 flex items-center"
                  >
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-xs text-text-secondary/70 ml-1.5">({lang.level})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        
          <TechStackCarousel />
          <Education />
          <Certifications />
        </div>
      </main>
      <Footer />
    </div>
  );
}
