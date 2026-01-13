
import React from 'react';
import { History, Target, Users } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const About: React.FC<AboutProps> = ({ darkMode }) => {
  const values = [
    {
      title: 'Our Heritage',
      desc: 'Founded with a love for classic typesetting and a vision for modern reach.',
      icon: <History className="text-rose-500" />
    },
    {
      title: 'Our Mission',
      desc: 'Bridging the gap between brilliant manuscripts and avid readers globally.',
      icon: <Target className="text-rose-500" />
    },
    {
      title: 'Our Community',
      desc: 'We are more than a company; we are a family of authors, editors, and fans.',
      icon: <Users className="text-rose-500" />
    }
  ];

  return (
    <section id="about" className={`py-24 ${darkMode ? 'bg-zinc-800/50' : 'bg-rose-50/50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/about1/300/400" className="rounded-xl shadow-lg mt-8" alt="About" />
            <img src="https://picsum.photos/seed/about2/300/400" className="rounded-xl shadow-lg" alt="About" />
          </div>
          <div className="space-y-8">
            <h2 className={`text-4xl font-bold serif-font ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
              Independent Publishing, <span className="text-rose-600 dark:text-rose-400">Personal Touch.</span>
            </h2>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Agni IT Solutions started in a small home office in 2010. Today, while we have grown in numbers, our commitment to small-scale, high-quality publication remains unchanged. 
              We treat every book like our only book, ensuring perfection from the first draft to the final print.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 pt-4">
              {values.map((v) => (
                <div key={v.title} className="space-y-3">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-lg ${darkMode ? 'bg-zinc-700' : 'bg-white shadow-sm'}`}>
                    {v.icon}
                  </div>
                  <h3 className={`font-semibold ${darkMode ? 'text-zinc-200' : 'text-zinc-800'}`}>{v.title}</h3>
                  <p className={`text-sm ${darkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
