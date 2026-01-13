
import React from 'react';
import { BookOpen, Twitter, Facebook, Instagram, Linkedin, Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { title: 'Company', links: ['About Us', 'Our Team', 'Careers', 'Blog'] },
    { title: 'Explore', links: ['New Releases', 'Bestsellers', 'Submission Guidelines', 'Portfolio'] },
    { title: 'Support', links: ['Help Center', 'FAQs', 'Privacy Policy', 'Terms of Service'] }
  ];

  return (
    <footer className={`pt-20 pb-10 border-t ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <BookOpen className={darkMode ? 'text-rose-500' : 'text-rose-600'} size={32} />
              <span className={`text-2xl font-bold serif-font ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                Agni IT Solutions
              </span>
            </div>
            <p className={`text-sm leading-relaxed max-w-xs ${darkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
              Bridging the gap between brilliant authors and passionate readers worldwide. We are small but we provide solutions that make big waves.
            </p>
            <div className="flex gap-4">
              {[Twitter, Facebook, Instagram, Linkedin].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${darkMode ? 'bg-zinc-800 text-zinc-400 hover:bg-rose-900/40 hover:text-rose-400' : 'bg-zinc-100 text-zinc-500 hover:bg-rose-100 hover:text-rose-600'}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="space-y-6">
              <h4 className={`text-xs font-bold uppercase tracking-widest ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>
                {group.title}
              </h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className={`text-sm transition-colors hover:text-rose-600 ${darkMode ? 'text-zinc-500 hover:text-rose-400' : 'text-zinc-500'}`}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 ${darkMode ? 'border-zinc-800' : 'border-zinc-100'}`}>
          <p className={`text-xs ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
            &copy; {currentYear} Agni IT Solutions Ltd. All rights reserved.
          </p>
          <p className={`text-xs flex items-center gap-1 ${darkMode ? 'text-zinc-500' : 'text-zinc-400'}`}>
            Made with <Heart size={14} className="text-rose-600 fill-rose-600" /> for Authors and Innovators Everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
