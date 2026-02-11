import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-cyber-dark/80 backdrop-blur-md border-b border-cyber-green/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-cyber-green to-cyber-cyan rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-cyber-darker font-bold text-xl">C</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyber-green to-cyber-cyan bg-clip-text text-transparent">
              Cyberlinks
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isActive('/')
                  ? 'bg-cyber-green text-cyber-darker shadow-lg shadow-cyber-green/30'
                  : 'text-gray-300 hover:text-cyber-green hover:bg-cyber-gray'
              }`}
            >
              Home
            </Link>
            <Link
              to="/books"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isActive('/books')
                  ? 'bg-cyber-cyan text-cyber-darker shadow-lg shadow-cyber-cyan/30'
                  : 'text-gray-300 hover:text-cyber-cyan hover:bg-cyber-gray'
              }`}
            >
              Books
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                isActive('/about')
                  ? 'bg-gradient-to-r from-cyber-green to-cyber-cyan text-cyber-darker shadow-lg shadow-cyber-green/30'
                  : 'text-gray-300 hover:text-white hover:bg-cyber-gray'
              }`}
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
