
import React from 'react';
import type { Subject } from './types';

export const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/your-group-invite-code";

const BookOpenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
    </svg>
);

const BeakerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.66.535-1.187 1.187-1.187h.375c.652 0 1.187.527 1.187 1.187v11.625c0 .66-.535 1.187-1.187 1.187h-.375c-.652 0-1.187-.527-1.187-1.187V6.087Zm-3.375 0c0-.66.535-1.187 1.187-1.187h.375c.652 0 1.187.527 1.187 1.187v11.625c0 .66-.535 1.187-1.187 1.187h-.375c-.652 0-1.187-.527-1.187-1.187V6.087Zm-3.375 0c0-.66.535-1.187 1.187-1.187h.375c.652 0 1.187.527 1.187 1.187v11.625c0 .66-.535 1.187-1.187 1.187h-.375c-.652 0-1.187-.527-1.187-1.187V6.087Z" />
    </svg>
);

const CpuChipIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 21v-1.5M15.75 3v1.5M12 21v-1.5m3.75-18v1.5M12 3v1.5m0 15v1.5m-3.75-18v1.5M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
);

export const SEMESTER_DATA: { [key: string]: Subject[] } = {
  '1': [
    { id: 'm1', name: 'Engineering Mathematics-I', description: 'Fundamental concepts of calculus and linear algebra.', icon: <BookOpenIcon /> },
    { id: 'phy', name: 'Engineering Physics', description: 'Principles of physics relevant to engineering.', icon: <BeakerIcon /> },
    { id: 'bme', name: 'Basic Mechanical Engg.', description: 'Introduction to mechanical systems and thermodynamics.', icon: <CpuChipIcon /> },
    { id: 'bee', name: 'Basic Electrical Engg.', description: 'Fundamentals of circuits and electrical machines.', icon: <CpuChipIcon /> },
    { id: 'comm', name: 'Communication Skills', description: 'Developing professional communication abilities.', icon: <BookOpenIcon /> },
  ],
  '2': [
    { id: 'm2', name: 'Engineering Mathematics-II', description: 'Advanced topics in calculus and differential equations.', icon: <BookOpenIcon /> },
    { id: 'chem', name: 'Engineering Chemistry', description: 'Chemical principles and their engineering applications.', icon: <BeakerIcon /> },
    { id: 'bce', name: 'Basic Civil Engg.', description: 'Introduction to civil engineering structures.', icon: <CpuChipIcon /> },
    { id: 'ed', name: 'Engineering Drawing', description: 'Techniques for technical drawing and visualization.', icon: <BookOpenIcon /> },
    { id: 'bcs', name: 'Basic Computer Science', description: 'Introduction to programming and computer systems.', icon: <CpuChipIcon /> },
  ],
  '3': [
    { id: 'ds', name: 'Data Structures', description: 'Study of fundamental data structures and algorithms.', icon: <CpuChipIcon /> },
    { id: 'dld', name: 'Digital Logic Design', description: 'Principles of digital circuits and systems.', icon: <CpuChipIcon /> },
    { id: 'oop', name: 'Object Oriented Programming', description: 'Concepts of OOP using languages like C++ or Java.', icon: <CpuChipIcon /> },
    { id: 'math3', name: 'Mathematics-III', description: 'Discrete mathematics and numerical methods.', icon: <BookOpenIcon /> },
    { id: 'electronics', name: 'Analog Electronics', description: 'Study of electronic devices and circuits.', icon: <CpuChipIcon /> },
  ]
};
