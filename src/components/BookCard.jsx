import { useState } from 'react';

function BookCard({ book }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-96 perspective-1000 cursor-pointer group"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front of card */}
        <div className="absolute w-full h-full backface-hidden">
          <div className="h-full bg-cyber-gray rounded-xl overflow-hidden border border-cyber-green/20 card-glow group-hover:border-cyber-cyan/50 transition-all duration-300">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={book.cover} 
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark to-transparent opacity-60"></div>
              <div className="absolute top-2 right-2 bg-cyber-green/90 text-cyber-darker px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                <span>⭐</span>
                <span>{book.rating}</span>
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="text-xl font-bold text-cyber-green mb-2 line-clamp-2 group-hover:text-cyber-cyan transition-colors">
                {book.title}
              </h3>
              <p className="text-gray-400 text-sm mb-3">by {book.author}</p>
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-cyber-cyan/20 text-cyber-cyan text-xs rounded-full border border-cyber-cyan/30">
                  {book.genre}
                </span>
                <span className="text-gray-500 text-xs">{book.year}</span>
              </div>
              <p className="text-gray-300 text-sm line-clamp-3">
                {book.description}
              </p>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180">
          <div className="h-full bg-gradient-to-br from-cyber-green/20 to-cyber-cyan/20 rounded-xl border-2 border-cyber-cyan p-6 flex flex-col justify-between backdrop-blur-sm">
            <div>
              <h3 className="text-2xl font-bold text-cyber-cyan mb-4">{book.title}</h3>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                {book.description}
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Author:</span>
                <span className="text-cyber-green font-medium">{book.author}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Pages:</span>
                <span className="text-cyber-green font-medium">{book.pages}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Genre:</span>
                <span className="text-cyber-cyan font-medium">{book.genre}</span>
              </div>
              <button className="w-full btn-primary mt-4">
                Read More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
