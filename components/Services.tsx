
import React from 'react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';

interface ServicesProps {
  darkMode: boolean;
}

const Services: React.FC<ServicesProps> = ({ darkMode }) => {
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className={`text-4xl font-bold serif-font ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
            Full-Spectrum <span className="text-rose-600 dark:text-rose-400">Author Services</span>
          </h2>
          <p className={`${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            From concept to bookshelf, we provide the expertise needed to navigate the complex world of modern publishing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((s) => {
            // Dynamically get icon from Lucide
            const IconComponent = (Icons as any)[s.iconName];
            return (
              <div 
                key={s.id} 
                className={`group p-8 rounded-2xl text-left transition-all duration-300 ${darkMode ? 'bg-zinc-800 hover:bg-zinc-700 border-zinc-700' : 'bg-white hover:bg-rose-50 border-zinc-100'} border shadow-sm hover:shadow-md hover:-translate-y-1`}
              >
                <div className={`w-14 h-14 mb-6 rounded-xl flex items-center justify-center transition-colors ${darkMode ? 'bg-zinc-700 text-rose-400 group-hover:bg-rose-900/40' : 'bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white'}`}>
                  {IconComponent ? <IconComponent size={28} /> : null}
                </div>
                <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-zinc-800'}`}>{s.title}</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>{s.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
