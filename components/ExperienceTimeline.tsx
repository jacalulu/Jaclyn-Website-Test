import React from 'react';
import type { ExperienceItem, ExperienceSubItem } from '../types';

const SubItem: React.FC<{ item: ExperienceSubItem }> = ({ item }) => (
  <li className="ml-4 pl-4 border-l border-slate-200 py-1">
    <div className="font-medium text-charcoal">
      <span className="text-charcoal/60 mr-2">{item.date}:</span>
      {item.description}
    </div>
    {item.details.length > 0 && (
      <p className="text-sm text-charcoal/60 mt-1">{item.details.join(' ')}</p>
    )}
    {item.links && (
      <div className="mt-2 flex flex-wrap gap-x-3">
        {item.links.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-brand-blue hover:underline"
          >
            {link.name}
          </a>
        ))}
      </div>
    )}
  </li>
);

export const ExperienceTimeline: React.FC<{ experiences: ExperienceItem[] }> = ({ experiences }) => {
  return (
    <section id="experience" className="py-16 md:py-24 animate-fade-in-up">
      <div className="text-left mb-12">
        <h2 className="font-grotesk text-3xl md:text-4xl font-bold text-charcoal tracking-tight">Experience</h2>
        <p className="mt-2 text-charcoal/80 max-w-2xl">A timeline of my product leadership journey.</p>
      </div>
      <div className="space-y-12">
        {experiences.map((exp, expIdx) => (
          <div key={expIdx} className="relative pl-8 sm:pl-12">
            <div className="absolute left-0 top-1 h-full w-px bg-slate-200"></div>
            <div className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-brand-blue -translate-x-[5px]"></div>
            <h3 className="text-2xl font-bold font-grotesk text-charcoal">{exp.company}</h3>
            <div className="mt-4 space-y-8">
              {exp.roles.map((role, roleIdx) => (
                <div key={roleIdx}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <h4 className="font-semibold text-lg text-charcoal">{role.title}</h4>
                    <p className="text-sm text-charcoal/60 mt-1 sm:mt-0">{role.period}</p>
                  </div>
                  <ul className="mt-3 space-y-3 text-charcoal/80">
                    {role.details.map((detail, detailIdx) => {
                      if (typeof detail === 'string') {
                        return <li key={detailIdx} className="list-disc list-inside">{detail}</li>;
                      }
                      return <SubItem key={detailIdx} item={detail} />;
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};