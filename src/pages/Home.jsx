import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        {/* Animated background effect */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyber-green rounded-full filter blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyber-cyan rounded-full filter blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        </div>

        <div className={`max-w-6xl mx-auto text-center relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyber-green via-cyber-cyan to-cyber-green bg-clip-text text-transparent animate-glow">
              Discover Your Next
            </span>
            <br />
            <span className="text-white">Great Read</span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Explore curated book recommendations powered by intelligent algorithms. 
            Find books that match your interests, mood, and reading goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/books" className="btn-primary">
              Explore Books
            </Link>
            <Link to="/about" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-cyber-dark/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-cyber-green to-cyber-cyan bg-clip-text text-transparent">
              Why Choose Cyberlinks?
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-cyber-gray rounded-xl p-8 border border-cyber-green/20 hover:border-cyber-green/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyber-green/20 card-glow group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyber-green to-cyber-cyan rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="text-2xl font-bold text-cyber-green mb-4">Smart Discovery</h3>
              <p className="text-gray-400 leading-relaxed">
                Our intelligent recommendation system helps you discover books tailored to your unique preferences and reading history.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-cyber-gray rounded-xl p-8 border border-cyber-cyan/20 hover:border-cyber-cyan/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyber-cyan/20 card-glow group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyber-cyan to-cyber-green rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📚</span>
              </div>
              <h3 className="text-2xl font-bold text-cyber-cyan mb-4">Vast Library</h3>
              <p className="text-gray-400 leading-relaxed">
                Access thousands of books across all genres, from classic literature to modern bestsellers and hidden gems.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-cyber-gray rounded-xl p-8 border border-cyber-green/20 hover:border-cyber-green/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyber-green/20 card-glow group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyber-green to-cyber-cyan rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold text-cyber-green mb-4">Quick & Easy</h3>
              <p className="text-gray-400 leading-relaxed">
                Browse, filter, and find your next favorite book in seconds with our intuitive and fast interface.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-cyber-green/10 to-cyber-cyan/10 rounded-2xl p-12 border border-cyber-green/30">
            <h2 className="text-4xl font-bold mb-6 text-white">
              Ready to Start Your Reading Journey?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of readers discovering their next favorite book
            </p>
            <Link to="/books" className="btn-primary inline-block">
              Browse Collection →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
