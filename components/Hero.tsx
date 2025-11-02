import React from 'react';
import type { SocialLink } from '../types';

interface HeroProps {
  socialLinks: SocialLink[];
}

export const Hero: React.FC<HeroProps> = ({ socialLinks }) => {
  return (
    <section className="py-24 md:py-32 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-grotesk text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-slate-900 animate-fade-in-up">
          Driving AI Innovation
        </h1>
        <p className="mt-4 md:mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Product Director at Google Labs, building the future of AI products.
          Formerly started Google AI Studio and the Gemini API.
        </p>
        <div className="mt-8 md:mt-10 flex justify-center items-center space-x-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-full text-slate-600 bg-slate-200/70 hover:bg-slate-300/70 hover:text-slate-900 transition-all duration-300"
            >
              <link.icon className="h-5 w-5 mr-2 -ml-1 text-slate-500 group-hover:text-slate-800 transition-colors" />
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
