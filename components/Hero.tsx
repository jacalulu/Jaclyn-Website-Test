import React from 'react';
import type { SocialLink } from '../types';

interface HeroProps {
  socialLinks: SocialLink[];
}

export const Hero: React.FC<HeroProps> = ({ socialLinks }) => {
  return (
    <section className="py-24 md:py-32 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-grotesk text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-charcoal animate-fade-in-up">
          Driving AI Innovation
        </h1>
        <p className="mt-4 md:mt-6 text-lg md:text-xl text-charcoal/80 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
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
              aria-label={link.name}
              className="group w-14 h-14 rounded-full bg-white/70 backdrop-blur-sm border border-slate-200/80 flex items-center justify-center hover:bg-white hover:border-slate-300 hover:scale-110 transition-all duration-300"
            >
              <link.icon className="h-6 w-6 text-charcoal/70 group-hover:text-charcoal transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};