import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedHighlights } from './components/FeaturedHighlights';
import { About } from './components/About';
import { RecentHighlights } from './components/RecentHighlights';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import type { SocialLink, Highlight, ExperienceItem } from './types';

const socialLinks: SocialLink[] = [
  { 
    name: 'LinkedIn', 
    url: 'https://www.linkedin.com/in/jaclynkonzelmann/',
    icon: (props) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
    )
  },
  { 
    name: 'X', 
    url: 'https://twitter.com/JaclynKonzelman',
    icon: (props) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 6L6 18M6 6l12 12"/></svg>
    )
  },
  {
    name: 'Substack',
    url: '#', // Placeholder URL
    icon: (props) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 6L9 17l-5-5"/></svg>
    )
  }
];

const recentHighlightsData: Highlight[] = [
  { title: "Product Growth Podcast", links: [{ name: "YouTube", url: "#" }, { name: "Spotify", url: "#" }, { name: "Apple", url: "#" }] },
  { title: "Sequoia Training Data Podcast", links: [{ name: "Website", url: "#" }, { name: "Apple", url: "#" }, { name: "Spotify", url: "#" }, { name: "YouTube", url: "#" }, { name: "Amazon", url: "#" }] },
  { title: "The Information Article: AI Shopping Race", links: [{ name: "Read", url: "#" }] },
  { title: "Google I/O Fireside Chat", links: [{ name: "Watch", url: "#" }] },
  { title: "Bloomberg Interview 2025: Google AI Agent", links: [{ name: "Read", url: "#" }] },
  { title: "Project Mariner Launch Video", links: [{ name: "X", url: "#" }, { name: "YouTube", url: "#" }] },
  { title: "Competition Announcement Winner", links: [{ name: "YouTube", url: "#" }] },
  { title: "Developer Keynote at Google I/O 2024", links: [{ name: "Watch", url: "#" }] }
];

const experienceData: ExperienceItem[] = [
  {
    company: "Google",
    roles: [
      {
        title: "Director of Product Management, Google Labs",
        period: "2024 – Present",
        details: [
          {
            date: "September 2025",
            description: "My team launched Mixboard",
            details: ["Mixboard is a new way to visualize your ideas from Google Labs."],
            links: [{ name: "Google Keyword Blog", url: "#" }]
          },
          {
            date: "August 2025",
            description: "my team launched Stax",
            details: ["Stop “vibe testing” your LLMs. It's time for real evals."],
            links: [{ name: "Google for Developers", url: "#" }]
          },
          {
            date: "July 2025",
            description: "my team launched Opal",
            details: ["Introducing Opal: describe, create, and share your AI mini-apps."],
            links: [{ name: "Google for Developers", url: "#" }]
          },
          "Product lead for Project Mariner - exploring the future of human-agent interactions",
        ]
      },
      {
        title: "Group Product Manager, Google Labs",
        period: "2022 – 2024",
        details: [
          { date: "May 2024", description: "Launched Gemini 1.5 Flash", details: [], links: [{ name: "Keyword", url: "#" }] },
          { date: "April 2024", description: "Gemini native audio understanding", details: [], links: [{ name: "Google Developer Blog Post", url: "#" }] },
          { date: "February 2024", description: "Gemini 1M context window", details: [], links: [{ name: "Google Developer Blog Post", url: "#" }] },
          { date: "December 2023", description: "Launched Google AI Studio and the Gemini API", details: [], links: [{ name: "TechCrunch", url: "#" }, { name: "Keyword", url: "#" }] },
        ]
      },
      {
        title: "Product Manager, Google Assistant",
        period: "2017 – 2022",
        details: [
          "Worked on various speech and perception features:",
          { date: "2022", description: "Quick Phrases", details: [], links: [{ name: "Google Keyword Blog", url: "#" }] },
          { date: "2020", description: "Voice Filter Speech Modelling Advancements", details: [], links: [{ name: "Google Research Blog Post", url: "#" }] },
          { date: "2019", description: "Quick Gestures", details: [], links: [{ name: "I/O Keynote", url: "#" }] },
          { date: "2019", description: "Face Match", details: [], links: [{ name: "I/O Keynote", url: "#" }] },
          { date: "2019", description: "Simple Stop", details: [], links: [{ name: "I/O Keynote", url: "#" }] },
          { date: "2018", description: "Multilingual Assistant", details: [], links: [{ name: "MIT Technology Review", url: "#" }] },
          { date: "2017", description: "Continued Conversation", details: [], links: [{ name: "Google Keyword Blog", url: "#" }] },
        ]
      }
    ]
  },
  {
    company: "Weebly",
    roles: [
      {
        title: "Group Product Manager",
        period: "2016 – 2017",
        details: ["Led five product areas, including eCommerce and international expansion, launching key features like real-time shipping rates and gift cards."]
      },
      {
        title: "Senior Product Manager",
        period: "2014 – 2016",
        details: ["Initiated the Weebly App Center and enhanced core features, collaborating with partners like Google and Square."]
      }
    ]
  },
  {
    company: "Amulyte (Y Combinator W13)",
    roles: [
      {
        title: "Co-Founder",
        period: "2013 – 2014",
        details: ["Developed a modern emergency response device, participated in Y Combinator, and secured seed funding."]
      }
    ]
  },
  {
    company: "Microsoft",
    roles: [
      {
        title: "Program Manager, Outlook",
        period: "2010 – 2012",
        details: ["Designed and implemented new features for Outlook, focusing on user experience and interface optimization."]
      }
    ]
  }
];


const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      <main className="px-4 md:px-8 max-w-7xl mx-auto">
        <Hero socialLinks={socialLinks} />
        <FeaturedHighlights />
        <About />
        <RecentHighlights highlights={recentHighlightsData} />
        <ExperienceTimeline experiences={experienceData} />
      </main>
      <Footer socialLinks={socialLinks} />
    </div>
  );
};

export default App;
