
import React, { useState, useEffect } from 'react';
import { BOOKS, GENRES, YEARS } from '../constants';
import { ChevronLeft, ChevronRight, Info, Search, FilterX } from 'lucide-react';
import { IconButton, Button, TextField, MenuItem, Select, FormControl, InputLabel, InputAdornment } from '@mui/material';

interface CarouselProps {
  darkMode: boolean;
}

const PublicationCarousel: React.FC<CarouselProps> = ({ darkMode }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All Genres');
  const [selectedYear, setSelectedYear] = useState('All Years');

  // Filter logic using basic array methods
  const filteredBooks = BOOKS.filter((book) => {
    const matchesSearch = 
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGenre = selectedGenre === 'All Genres' || book.genre === selectedGenre;
    
    const matchesYear = selectedYear === 'All Years' || book.year.toString() === selectedYear;

    if (matchesSearch && matchesGenre && matchesYear) {
      return true;
    }
    return false;
  });

  const next = () => {
    if (filteredBooks.length > 0) {
      if (activeIndex === filteredBooks.length - 1) {
        setActiveIndex(0);
      } else {
        setActiveIndex(activeIndex + 1);
      }
    }
  };

  const prev = () => {
    if (filteredBooks.length > 0) {
      if (activeIndex === 0) {
        setActiveIndex(filteredBooks.length - 1);
      } else {
        setActiveIndex(activeIndex - 1);
      }
    }
  };

  // Reset active index when filters change
  useEffect(() => {
    setActiveIndex(0);
  }, [searchTerm, selectedGenre, selectedYear]);

  // Auto-play only if there are results
  useEffect(() => {
    if (filteredBooks.length > 1) {
      const timer = setInterval(next, 5000);
      return () => clearInterval(timer);
    }
  }, [activeIndex, filteredBooks.length]);

  return (
    <section id="publications" className={`py-24 overflow-hidden ${darkMode ? 'bg-zinc-900' : 'bg-zinc-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <h2 className={`text-4xl font-bold serif-font ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
            Explore Our <span className="text-rose-600 dark:text-rose-400">Library</span>
          </h2>
          <p className={`${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
            Search through our curated collection of extraordinary stories.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className={`mb-12 p-6 rounded-2xl shadow-sm border transition-colors ${darkMode ? 'bg-zinc-800 border-zinc-700' : 'bg-white border-zinc-200'}`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2">
              <TextField
                fullWidth
                placeholder="Search by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                variant="outlined"
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} className="text-rose-500" />
                    </InputAdornment>
                  ),
                  style: { color: darkMode ? '#fff' : '#000' }
                }}
                InputLabelProps={{ style: { color: darkMode ? '#a1a1aa' : '#71717a' } }}
              />
            </div>
            
            <div>
              <FormControl fullWidth size="small">
                <InputLabel style={{ color: darkMode ? '#a1a1aa' : '#71717a' }}>Genre</InputLabel>
                <Select
                  value={selectedGenre}
                  label="Genre"
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  style={{ color: darkMode ? '#fff' : '#000' }}
                >
                  {GENRES.map((g) => (
                    <MenuItem key={g} value={g}>{g}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>

            <div>
              <FormControl fullWidth size="small">
                <InputLabel style={{ color: darkMode ? '#a1a1aa' : '#71717a' }}>Year</InputLabel>
                <Select
                  value={selectedYear}
                  label="Year"
                  onChange={(e) => setSelectedYear(e.target.value)}
                  style={{ color: darkMode ? '#fff' : '#000' }}
                >
                  {YEARS.map((y) => (
                    <MenuItem key={y} value={y}>{y}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          </div>
        </div>

        {/* Dynamic Display Area */}
        {filteredBooks.length > 0 ? (
          <>
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-6">
              <p className={`text-sm font-medium ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
                Showing {filteredBooks.length} results
              </p>
              <div className="flex gap-2">
                <IconButton 
                  onClick={prev} 
                  disabled={filteredBooks.length <= 1}
                  className={`border ${darkMode ? 'border-zinc-700 text-zinc-300 disabled:opacity-30' : 'border-zinc-200 text-zinc-600 disabled:opacity-30'}`}
                >
                  <ChevronLeft size={24} />
                </IconButton>
                <IconButton 
                  onClick={next} 
                  disabled={filteredBooks.length <= 1}
                  className={`border ${darkMode ? 'border-zinc-700 text-zinc-300 disabled:opacity-30' : 'border-zinc-200 text-zinc-600 disabled:opacity-30'}`}
                >
                  <ChevronRight size={24} />
                </IconButton>
              </div>
            </div>

            <div className="relative">
              <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
                {filteredBooks.map((book) => (
                  <div key={book.id} className="w-full flex-shrink-0 px-4">
                    <div className={`flex flex-col md:flex-row gap-8 items-center rounded-3xl p-8 md:p-12 ${darkMode ? 'bg-zinc-800' : 'bg-white shadow-xl'}`}>
                      <div className="w-full md:w-1/3 aspect-[2/3] max-w-[280px]">
                        <img 
                          src={book.coverImage} 
                          alt={book.title} 
                          className="w-full h-full object-cover rounded-xl shadow-2xl border-4 border-white dark:border-zinc-700"
                        />
                      </div>
                      <div className="flex-1 space-y-6 text-center md:text-left">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
                             <span className="bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 text-xs px-2 py-1 rounded uppercase font-bold tracking-tighter">
                                {book.genre}
                             </span>
                             <span className="text-xs text-zinc-400 font-mono">
                                Published {book.year}
                             </span>
                          </div>
                          <h3 className={`text-3xl md:text-4xl font-bold serif-font ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{book.title}</h3>
                          <p className="text-rose-600 dark:text-rose-400 font-medium text-lg">by {book.author}</p>
                        </div>
                        <p className={`text-lg italic leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                          "{book.description}"
                        </p>
                        <div className="pt-4">
                          <Button 
                            variant="contained"
                            className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 rounded-lg px-8 py-3 capitalize"
                            startIcon={<Info size={18} />}
                          >
                            Book Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Indicators */}
            {filteredBooks.length > 1 && (
              <div className="flex justify-center gap-3 mt-12">
                {filteredBooks.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${activeIndex === i ? 'w-8 bg-rose-600' : 'w-2 bg-zinc-300 dark:bg-zinc-700'}`}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className={`py-20 text-center space-y-6 rounded-3xl border-2 border-dashed ${darkMode ? 'border-zinc-700 text-zinc-500' : 'border-zinc-200 text-zinc-400'}`}>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-800">
              <FilterX size={40} className="text-zinc-300 dark:text-zinc-600" />
            </div>
            <div className="space-y-2">
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-zinc-800'}`}>No publications found</h3>
              <p className="max-w-xs mx-auto">Try adjusting your search terms or filters to find what you're looking for.</p>
            </div>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setSelectedGenre('All Genres');
                setSelectedYear('All Years');
              }}
              className="text-rose-600 hover:text-rose-700 font-bold"
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PublicationCarousel;
