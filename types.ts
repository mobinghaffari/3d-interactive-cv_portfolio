// FIX: Import React to provide the correct types for JSX elements in a .ts file.
import type * as React from 'react';

export interface Skill {
  name: string;
  // FIX: Use React.ReactElement to avoid "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
    degree: string;
    institution: string;
    period: string;
}

export type SectionId = 'about' | 'skills' | 'experience' | 'projects' | 'education' | 'contact';

export interface Section {
  id: SectionId;
  title: string;
  data: any;
}