import React from 'react';
import type { Highlight } from '../types';

const ExternalLinkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
);

const cardColors = [
  'bg-brand-blue/10',
  'bg-brand-coral/10',
  'bg-brand-teal/10',
  'bg-brand-yellow/20',
  'bg-brand-pink/10',
];

const linkHoverColors = [
    'hover:bg-brand-blue/20',
    'hover:bg-brand-coral/20',
    'hover:bg-brand-teal/20',
    'hover:bg-brand-yellow/30',
    'hover:bg-brand-pink/20',
]

export const RecentHighlights: React.FC<{ highlights: Highlight[] }> = ({ highlights }) => {
  return (
    <section id="highlights" className="py-16 md:py-24 animate-fade-in-up">
      <div className="text-left mb-12">
        <h2 className="font-grotesk text-3xl md:text-4xl font-bold text-charcoal tracking-tight">Recent Highlights</h2>
        <p className="mt-2 text-charcoal/80 max-w-2xl">A selection of recent talks, podcasts, and press mentions.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {highlights.map((highlight, index) => (
          <div key={index} className={`p-6 rounded-2xl transition-all duration-300 group hover:shadow-lg ${cardColors[index % cardColors.length]}`}>
            <h3 className="font-bold text-lg text-charcoal mb-4">{highlight.title}</h3>
            <div className="flex flex-wrap gap-2">
              {highlight.links.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center text-sm font-medium px-3 py-1.5 rounded-full transition-colors ${linkHoverColors[index % linkHoverColors.length]} text-charcoal/80`}
                >
                  {link.name}
                  <ExternalLinkIcon className="ml-1.5 h-3.5 w-3.5 text-charcoal/50" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};