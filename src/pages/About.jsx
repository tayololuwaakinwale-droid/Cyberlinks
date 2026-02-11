import { useEffect, useState } from 'react';

function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyber-green to-cyber-cyan bg-clip-text text-transparent">
              About Cyberlinks
            </span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Your gateway to discovering amazing books in the digital age
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-cyber-gray rounded-2xl p-8 md:p-12 mb-8 border border-cyber-green/20 hover:border-cyber-green/50 transition-all duration-300 card-glow">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-cyber-green to-cyber-cyan rounded-xl flex items-center justify-center text-3xl">
              🎯
            </div>
            <h2 className="text-3xl font-bold text-cyber-green">Our Mission</h2>
          </div>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            Cyberlinks is dedicated to connecting readers with their perfect next book. We believe that every reader deserves personalized recommendations that match their unique tastes, interests, and reading goals.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed">
            Through innovative technology and a passion for literature, we're building a platform that makes book discovery effortless, engaging, and exciting.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-cyber-green/10 to-transparent rounded-xl p-6 border border-cyber-green/30 hover:shadow-lg hover:shadow-cyber-green/20 transition-all duration-300">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-cyber-green mb-3">Modern Technology</h3>
            <p className="text-gray-400">
              Built with React and Tailwind CSS for a fast, responsive, and beautiful user experience across all devices.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyber-cyan/10 to-transparent rounded-xl p-6 border border-cyber-cyan/30 hover:shadow-lg hover:shadow-cyber-cyan/20 transition-all duration-300">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-cyber-cyan mb-3">Beautiful Design</h3>
            <p className="text-gray-400">
              A cyberpunk-inspired dark theme with smooth animations and interactive elements that make browsing a pleasure.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyber-green/10 to-transparent rounded-xl p-6 border border-cyber-green/30 hover:shadow-lg hover:shadow-cyber-green/20 transition-all duration-300">
            <div className="text-4xl mb-4">📖</div>
            <h3 className="text-xl font-bold text-cyber-green mb-3">Curated Collection</h3>
            <p className="text-gray-400">
              Carefully selected books across multiple genres, from timeless classics to contemporary bestsellers.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyber-cyan/10 to-transparent rounded-xl p-6 border border-cyber-cyan/30 hover:shadow-lg hover:shadow-cyber-cyan/20 transition-all duration-300">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-cyber-cyan mb-3">Smart Filtering</h3>
            <p className="text-gray-400">
              Advanced search and filtering options to help you find exactly what you're looking for in seconds.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-cyber-dark rounded-2xl p-8 md:p-12 border border-cyber-cyan/20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-cyber-cyan to-cyber-green rounded-xl flex items-center justify-center text-3xl">
              💻
            </div>
            <h2 className="text-3xl font-bold text-cyber-cyan">Built With</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-cyber-gray rounded-lg border border-cyber-green/20 hover:border-cyber-green/50 transition-all duration-300">
              <div className="text-5xl mb-3">⚛️</div>
              <h4 className="text-lg font-semibold text-cyber-green mb-2">React</h4>
              <p className="text-gray-400 text-sm">Component-based architecture for building interactive UIs</p>
            </div>
            <div className="text-center p-6 bg-cyber-gray rounded-lg border border-cyber-cyan/20 hover:border-cyber-cyan/50 transition-all duration-300">
              <div className="text-5xl mb-3">🎨</div>
              <h4 className="text-lg font-semibold text-cyber-cyan mb-2">Tailwind CSS</h4>
              <p className="text-gray-400 text-sm">Utility-first CSS framework for rapid UI development</p>
            </div>
            <div className="text-center p-6 bg-cyber-gray rounded-lg border border-cyber-green/20 hover:border-cyber-green/50 transition-all duration-300">
              <div className="text-5xl mb-3">🛣️</div>
              <h4 className="text-lg font-semibold text-cyber-green mb-2">React Router</h4>
              <p className="text-gray-400 text-sm">Seamless navigation between pages and components</p>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg mb-6">
            Ready to discover your next favorite book?
          </p>
          <a href="/books" className="btn-primary inline-block">
            Start Exploring →
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
