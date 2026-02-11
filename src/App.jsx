import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Books from './pages/Books';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cyber-darker">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/about" element={<About />} />
        </Routes>
        
        {/* Footer */}
        <footer className="bg-cyber-dark border-t border-cyber-green/20 py-8 mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-400">
              Made with <span className="text-cyber-green">❤️</span> by Cyberlinks Team
            </p>
            <p className="text-gray-500 text-sm mt-2">
              © 2024 Cyberlinks. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
