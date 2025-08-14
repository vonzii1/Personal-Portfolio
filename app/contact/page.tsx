import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { FiMail, FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-text">
      <Navbar />
      <main className="container mx-auto px-6 pt-32">
        <section className="max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-4xl font-bold mb-8">Get in Touch</h1>
          
          <div className="space-y-6">
            <p className="text-lg text-text-secondary">
              Have a project in mind or want to say hello? Feel free to reach out!
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Email */}
              <a 
                href="mailto:pediengcovonne@gmail.com"
                className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg transition-shadow group flex items-center p-4 rounded-xl hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className="p-3 bg-primary/10 rounded-lg mr-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <FiMail className="text-2xl text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Email</h3>
                  <p className="text-sm text-text-secondary">pediengcovonne@gmail.com</p>
                </div>
              </a>

              {/* GitHub */}
              <a 
                href="https://github.com/Vonzxii" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg transition-shadow group flex items-center p-4 rounded-xl hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className="p-3 bg-primary/10 rounded-lg mr-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <FiGithub className="text-2xl text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">GitHub</h3>
                  <p className="text-sm text-text-secondary">Vonzxii</p>
                </div>
              </a>

              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/in/vonne-carlo-pediengco-a47a3b258/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg transition-shadow group flex items-center p-4 rounded-xl hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className="p-3 bg-primary/10 rounded-lg mr-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <FiLinkedin className="text-2xl text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">LinkedIn</h3>
                  <p className="text-sm text-text-secondary">Vonne Carlo Pediengco</p>
                </div>
              </a>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/super_mariooovon/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg transition-shadow group flex items-center p-4 rounded-xl hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className="p-3 bg-primary/10 rounded-lg mr-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <FiInstagram className="text-2xl text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Instagram</h3>
                  <p className="text-sm text-text-secondary">super_mariooovon</p>
                </div>
              </a>
            </div>
            
            <div className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg pt-8">
              <h2 className="text-xl font-semibold mb-4">Or send me a message</h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg w-full px-4 py-2 rounded-lg bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg w-full px-4 py-2 rounded-lg bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="bg-card/50 backdrop-blur-lg rounded-2xl p-6 shadow-lg w-full px-4 py-2 rounded-lg bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="group relative px-6 py-3 w-full sm:w-auto font-medium rounded-lg overflow-hidden transition-all duration-300 ease-out
                    border-2 border-primary/20 dark:border-primary/30
                    bg-white dark:bg-card/50 backdrop-blur-sm
                    hover:border-primary/50 dark:hover:border-primary/60
                    hover:shadow-lg hover:shadow-primary/10 dark:hover:shadow-primary/5
                    hover:scale-[1.02] hover:bg-primary/5 dark:hover:bg-primary/10
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary/50
                    dark:focus-visible:ring-offset-card/50"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2 text-foreground">
                    <span>Send Message</span>
                    <svg 
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M14 5l7 7m0 0l-7 7m7-7H3" 
                      />
                    </svg>
                  </span>
                  {/* Gradient overlay on hover */}
                  <span className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  {/* Border highlight */}
                  <span className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 dark:group-hover:border-primary/30 transition-all duration-300 rounded-lg"></span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
