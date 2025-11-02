import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 animate-fade-in-up">
      <div className="text-left mb-12">
        <h2 className="font-grotesk text-3xl md:text-4xl font-bold text-charcoal tracking-tight">About Me</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-12 items-center">
        <div className="md:col-span-1">
          <img
            src="https://i.ibb.co/zscG0h7/jaclyn-konzelmann-sketch.png"
            alt="Jaclyn Konzelmann"
            className="rounded-2xl w-full h-auto object-cover shadow-lg aspect-[4/5]"
          />
        </div>
        <div className="md:col-span-2 text-charcoal/80 text-base md:text-lg space-y-4">
          <p>
            I'm Jaclyn Konzelmann, a product leader passionate about building transformative AI experiences. Currently, I serve as Director of Product Management at Google Labs, where I lead 0 to 1 initiatives like Project Mariner. I previously started Google AI Studio and the Gemini API.
          </p>
          <p>
            My career has spanned roles at Microsoft, co-founding a Y Combinator-backed startup, and scaling products at Weebly. Beyond product management, I share insights on AI and product strategy through my Substack newsletter, "Thursday Thoughts on AI," and engage with the community on platforms like LinkedIn and X.
          </p>
          <p>
            As a mother of three, I balance the dynamic worlds of tech and family life.
          </p>
        </div>
      </div>
    </section>
  );
};