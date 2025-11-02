import type * as React from 'react';

export interface Link {
  name: string;
  url: string;
}

export interface Highlight {
  title: string;
  links: Link[];
}

export interface ExperienceSubItem {
  date: string;
  description: string;
  details: string[];
  links?: Link[];
}

export interface ExperienceItem {
  company: string;
  roles: {
    title: string;
    period: string;
    details: (string | ExperienceSubItem)[];
  }[];
}

export interface SocialLink {
  name: string;
  url: string;
  // Fix: Import React types to resolve namespace errors for React.SVGProps and JSX.Element.
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}
