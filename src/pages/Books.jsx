import { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';
import { booksData, genres } from '../data/books';

function Books() {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [filteredBooks, setFilteredBooks] = useState(booksData);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    let result = booksData;

    // Filter by genre
    if (selectedGenre !== 'All') {
      result = result.filter(book => book.genre === selectedGenre);
    }

    // Filter by search query
    if (searchQuery) {
      result = result.filter(book => 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'year') {
      result = [...result].sort((a, b) => b.year - a.year);
    } else if (sortBy === 'title') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }

    setFilteredBooks(result);
  }, [selectedGenre, searchQuery, sortBy]);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyber-green to-cyber-cyan bg-clip-text text-transparent">
              Book Collection
            </span>
          </h1>
          <p className="text-gray-400 text-lg">Discover and explore our curated selection</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by title, author, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 bg-cyber-gray border-2 border-cyber-green/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyber-cyan focus:shadow-lg focus:shadow-cyber-cyan/20 transition-all duration-300"
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl">🔍</span>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Genre Filter */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {genres.map(genre => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedGenre === genre
                    ? 'bg-gradient-to-r from-cyber-green to-cyber-cyan text-cyber-darker shadow-lg'
                    : 'bg-cyber-gray text-gray-400 hover:text-cyber-green hover:border-cyber-green border border-transparent'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3">
            <label className="text-gray-400 text-sm">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-cyber-gray border border-cyber-green/30 rounded-lg text-white focus:outline-none focus:border-cyber-cyan cursor-pointer"
            >
              <option value="rating">Rating</option>
              <option value="year">Year</option>
              <option value="title">Title</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center">
          <p className="text-gray-400">
            Showing <span className="text-cyber-green font-semibold">{filteredBooks.length}</span> book{filteredBooks.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book, index) => (
              <div 
                key={book.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <BookCard book={book} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-gray-400 mb-2">No books found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Books;
