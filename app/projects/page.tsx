import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Projects from '../../components/about/Projects';

export default function ProjectsPage() {

  return (
    <div className="min-h-screen bg-background text-text">
      <main className="container mx-auto px-6 pt-32">
      <Navbar />
      <Projects />
      <Footer />
      </main>
    </div>
  );
}
