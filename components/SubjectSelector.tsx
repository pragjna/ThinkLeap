import React from 'react';
import { Subject } from '../types';

interface SubjectSelectorProps {
    onSelectSubject: (subject: Subject) => void;
}

interface SubjectConfig {
    name: Subject;
    icon: React.ReactNode;
    color: string;
}

const subjects: SubjectConfig[] = [
    {
        name: Subject.Math,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        color: 'bg-green-500 hover:bg-green-600',
    },
    {
        name: Subject.Science,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 003.86.517l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 01-.517-3.86l.477-2.387a2 2 0 00.547-1.806zM12 8V4m0 8c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
            </svg>
        ),
        color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
        name: Subject.English,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        color: 'bg-orange-500 hover:bg-orange-600',
    },
    {
        name: Subject.SocialStudies,
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.5a9 9 0 0110.586 0M6.343 6.343a7 7 0 019.9 0m-9.9 0l.001-.001m9.898 0l-.001.001M12 21a9 9 0 01-9-9" />
            </svg>
        ),
        color: 'bg-purple-500 hover:bg-purple-600',
    },
     {
        name: Subject.Coding,
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
        ),
        color: 'bg-red-500 hover:bg-red-600',
    },
];

const SubjectSelector: React.FC<SubjectSelectorProps> = ({ onSelectSubject }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Ready to Power Up Your Brain?</h1>
            <p className="text-xl text-gray-600 mb-12">Pick a subject and let the adventure begin!</p>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {subjects.map((subject) => (
                    <button
                        key={subject.name}
                        onClick={() => onSelectSubject(subject.name)}
                        className={`p-8 rounded-2xl text-white font-bold text-2xl flex flex-col items-center justify-center space-y-4 shadow-lg transform hover:-translate-y-2 transition-all duration-300 ${subject.color}`}
                    >
                        {subject.icon}
                        <span>{subject.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default SubjectSelector;
