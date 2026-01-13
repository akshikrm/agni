
import React from 'react';
import { Button } from '@mui/material';
import { ArrowRight, BookOpen } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400">
              <BookOpen size={14} />
              Crafting Legacies Since 2010
            </div>
            <h1 className={`text-5xl lg:text-7xl font-bold leading-tight serif-font ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
              Stories that <span className="text-rose-600 dark:text-rose-500 italic underline decoration-rose-200 dark:decoration-rose-800">Transcend</span> Time.
            </h1>
            <p className={`text-lg max-w-xl ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              At Agni IT Solutions, we believe every author has a world within them waiting to be explored. 
              We are a boutique publication house dedicated to quality, artistry, and global reach.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                variant="contained" 
                size="large"
                className="bg-rose-600 hover:bg-rose-700 dark:bg-rose-700 dark:hover:bg-rose-800 py-3 px-8 rounded-full shadow-lg hover:shadow-rose-500/20 transition-all capitalize font-semibold"
                endIcon={<ArrowRight size={20} />}
              >
                Start Your Journey
              </Button>
              <Button 
                variant="outlined" 
                size="large"
                className={`border-rose-600 text-rose-600 dark:border-rose-400 dark:text-rose-400 py-3 px-8 rounded-full hover:bg-rose-50 dark:hover:bg-rose-950 transition-all capitalize font-semibold`}
              >
                Browse Books
              </Button>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-8 border-white dark:border-zinc-800">
              <img 
                src="https://picsum.photos/seed/library/800/600" 
                alt="Library" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-rose-200 dark:bg-rose-900/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-zinc-200 dark:bg-zinc-800/50 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
