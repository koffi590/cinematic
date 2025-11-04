'use client';

import { useState } from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';

export default function SearchFilters() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  const genres = [
    'Action', 'Adventure', 'Comedy', 'Drama', 'Horror', 
    'Science Fiction', 'Thriller', 'Romance', 'Animation'
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i);

  return (
    <div className="bg-secondary rounded-lg cinema-border p-6 cinema-glow">
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FaSearch className="text-muted" />
        </div>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-primary border border-muted rounded-lg text-light placeholder-muted focus:outline-none focus:border-accent transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-light mb-2 text-sm font-medium">
            <FaFilter className="inline mr-2" />
            Genre
          </label>
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full px-3 py-2 bg-primary border border-muted rounded-lg text-light focus:outline-none focus:border-accent transition-colors"
          >
            <option value="">All Genres</option>
            {genres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-light mb-2 text-sm font-medium">
            Year
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full px-3 py-2 bg-primary border border-muted rounded-lg text-light focus:outline-none focus:border-accent transition-colors"
          >
            <option value="">All Years</option>
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <button className="w-full bg-accent text-light py-2 rounded-lg hover:bg-opacity-90 transition-colors font-semibold cinema-glow hover-glow">
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}