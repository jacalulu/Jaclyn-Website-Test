import React from 'react';
import type { Highlight, Link } from '../types';

const ExternalLinkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
);


export const RecentHighlights: React.FC<{ highlights: Highlight[] }> = ({ highlights }) => {
  return (
    <section id="highlights" className="py-16 md:py-24 animate-fade-in-up">
      <div className="text-left mb-12">
        <h2 className="font-grotesk text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Recent Highlights</h2>
        <p className="mt-2 text-slate-600 max-w-2xl">A selection of recent talks, podcasts, and press mentions.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {highlights.map((highlight, index) => (
          <div key={index} className="space-y-2">
            <h3 className="font-bold text-slate-800">{highlight.title}</h3>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {highlight.links.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-blue-600 group transition-colors"
                >
                  {link.name}
                  <ExternalLinkIcon className="ml-1 h-3 w-3 text-slate-400 group-hover:text-blue-500" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
