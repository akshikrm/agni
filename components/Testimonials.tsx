
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

interface TestimonialsProps {
  darkMode: boolean;
}

const Testimonials: React.FC<TestimonialsProps> = ({ darkMode }) => {
  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className={`text-4xl font-bold serif-font ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
            Voices of <span className="text-rose-600 dark:text-rose-400">Our Authors</span>
          </h2>
          <p className={`${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
            We take pride in the relationships we build with our writers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div 
              key={t.id} 
              className={`p-10 rounded-3xl flex flex-col items-center text-center space-y-6 relative ${darkMode ? 'bg-zinc-800' : 'bg-rose-50/50 shadow-sm border border-rose-100'}`}
            >
              <div className="absolute top-6 left-6 opacity-10">
                <Quote size={48} className="text-rose-600" />
              </div>
              <img 
                src={t.avatar} 
                alt={t.name} 
                className="w-20 h-20 rounded-full border-4 border-white dark:border-zinc-700 shadow-lg object-cover"
              />
              <p className={`text-lg italic leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                "{t.quote}"
              </p>
              <div>
                <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>{t.name}</h4>
                <p className="text-sm text-rose-600 dark:text-rose-400 uppercase tracking-wider font-semibold">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
