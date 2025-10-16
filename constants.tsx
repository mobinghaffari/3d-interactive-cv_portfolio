
import React from 'react';
import type { Section, Skill, Project, Experience, Education } from './types';
import { SectionId } from './types';

// Icons
const JavascriptIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-yellow-400"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.6 17.2h-1.8L6.4 14H5v3.2H3.2V6.8H5v5.8h1.4l1.4-2.6h1.8l-2.2 4 2.2 4zM15.5 10.7c0-1.8-1-3.1-2.9-3.1-1.9 0-2.8 1.3-2.8 3.1 0 1.8 1 3.1 2.9 3.1 1.9 0 2.8-1.3 2.8-3.1zm-1.8.1c0 .9-.4 1.4-1.1 1.4s-1.1-.5-1.1-1.4.4-1.4 1.1-1.4 1.1.5 1.1 1.4zm4.3 6.4h-1.8V9.8h-1.8v-1.6h5.3v1.6h-1.7v7.4z"/></svg>;
const ReactIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-cyan-400"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.5-8.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zM12 9.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm2.5 5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/><ellipse cx="12" cy="12" rx="4" ry="1.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="4" ry="1.5" transform="rotate(-60 12 12)"/></svg>;
const NodeIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-green-500"><path d="M21.9 9.38c-.1-1.52-1-2.9-2.43-3.66l-6.2-3.35a2.59 2.59 0 00-2.54 0L4.53 5.72C3.1 6.48 2.1 7.86 2.01 9.38l-.13 2.17a2.5 2.5 0 00.78 2.16l5.3 5.3c.7.7 1.64 1.1 2.65 1.1s1.95-.4 2.65-1.1l5.3-5.3a2.5 2.5 0 00.78-2.16l-.12-2.17zm-1.8.35L20 11.9a.5.5 0 01-.16.35l-5.3 5.3c-.3.3-.69.45-1.09.45s-.8-.15-1.09-.45L7.16 12.6a.5.5 0 01-.16-.35l.08-1.53c.06-1 .62-1.9 1.5-2.38l6.2-3.34c.5-.27 1.1-.27 1.6 0l.4.22c.88.48 1.44 1.38 1.5 2.38l.08 1.53z"/></svg>;
const ThreeJsIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-gray-200"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm8 14.5l-8 4-8-4v-9l8-4 8 4v9z"/><path d="M12 5.5L4.5 9.25l7.5 3.75 7.5-3.75L12 5.5zM4.5 11.75V15l7.5 3.75V15L4.5 11.75z"/></svg>;
const TailwindIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-teal-400"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3.5-9.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5zm7 0c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5z"/></svg>;


const SKILLS_DATA: Skill[] = [
  { name: 'JavaScript', icon: <JavascriptIcon /> },
  { name: 'React', icon: <ReactIcon /> },
  { name: 'Node.js', icon: <NodeIcon /> },
  { name: 'Three.js', icon: <ThreeJsIcon /> },
  { name: 'Tailwind CSS', icon: <TailwindIcon /> },
];

const PROJECTS_DATA: Project[] = [
  { title: 'Project Alpha', description: 'A real-time data visualization platform using D3 and React.', tags: ['React', 'D3.js', 'Websockets'] },
  { title: 'Project Beta', description: 'An e-commerce backend with Node.js, Express, and MongoDB.', tags: ['Node.js', 'API', 'Database'] },
  { title: 'Project Gamma', description: 'This very 3D portfolio, built with React Three Fiber.', tags: ['Three.js', 'React', 'UI/UX'] },
];

const EXPERIENCE_DATA: Experience[] = [
    { role: 'Senior Frontend Engineer', company: 'Tech Solutions Inc.', period: '2020 - Present', description: 'Led the development of interactive user interfaces for flagship products, mentored junior developers, and pioneered the adoption of 3D elements in web applications.'},
    { role: 'Frontend Developer', company: 'Innovate Co.', period: '2017 - 2020', description: 'Developed and maintained responsive web applications using React, contributing to a 30% increase in user engagement.'},
];

const EDUCATION_DATA: Education[] = [
    { degree: 'M.S. in Computer Science', institution: 'University of Technology', period: '2015 - 2017' },
    { degree: 'B.S. in Software Engineering', institution: 'State College', period: '2011 - 2015' },
]

const ABOUT_DATA = {
  name: 'John Doe',
  title: 'Creative Frontend Developer',
  bio: 'A passionate developer with a love for creating beautiful, intuitive, and magical user experiences. I specialize in turning complex problems into elegant, interactive solutions. When not coding, I explore the intersection of art and technology.'
};

const CONTACT_DATA = {
    email: 'john.doe@email.com',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
};

export const SECTIONS: Section[] = [
  { id: 'about' as SectionId, title: 'About Me', data: ABOUT_DATA },
  { id: 'skills' as SectionId, title: 'Skills', data: SKILLS_DATA },
  { id: 'experience' as SectionId, title: 'Experience', data: EXPERIENCE_DATA },
  { id: 'projects' as SectionId, title: 'Projects', data: PROJECTS_DATA },
  { id: 'education' as SectionId, title: 'Education', data: EDUCATION_DATA },
  { id: 'contact' as SectionId, title: 'Contact', data: CONTACT_DATA },
];
