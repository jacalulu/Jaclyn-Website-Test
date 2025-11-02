import React from 'react';

const HighlightCard: React.FC<{ title: string; description: string; imageUrl: string }> = ({ title, description, imageUrl }) => (
  <div className="group relative bg-charcoal rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
    <img src={imageUrl} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-300" />
    <div className="relative p-8 md:p-12 h-full flex flex-col justify-end">
      <h3 className="font-grotesk text-3xl md:text-4xl font-bold text-white">{title}</h3>
      <p className="mt-2 text-slate-300 max-w-md">{description}</p>
    </div>
  </div>
);

export const FeaturedHighlights: React.FC = () => {
  return (
    <section id="featured" className="py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="animate-fade-in-up">
          <HighlightCard
            title="Project Mariner"
            description="Spearheading the exploration of future human-agent interactions, a 0-to-1 initiative at Google Labs."
            imageUrl="https://images.unsplash.com/photo-1634017835447-35312d82b434?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200"
          />
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <HighlightCard
            title="Gemini API & AI Studio"
            description="Launched the foundational tools that empower developers to build with Google's most capable AI models."
            imageUrl="https://images.unsplash.com/photo-1694613146433-2feb2ce2a37b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200"
          />
        </div>
      </div>
    </section>
  );
};