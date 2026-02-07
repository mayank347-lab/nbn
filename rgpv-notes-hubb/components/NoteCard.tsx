
import React from 'react';
import type { Subject } from '../types';

interface NoteCardProps {
    subject: Subject;
}

const NoteCard: React.FC<NoteCardProps> = ({ subject }) => {
    return (
        <div className="bg-slate-800 rounded-lg shadow-lg p-6 flex flex-col items-start hover:bg-slate-700/50 transition-all duration-300 hover:scale-105 border border-slate-700">
            <div className="flex items-center gap-4 mb-4">
                <div className="bg-slate-900 p-3 rounded-full text-cyan-400">
                    {subject.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{subject.name}</h3>
            </div>
            <p className="text-slate-400 mb-6 flex-grow">{subject.description}</p>
            <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); alert('Download link not available yet!'); }}
                className="w-full text-center bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-500 transition-colors duration-300"
            >
                Download Notes
            </a>
        </div>
    );
};

export default NoteCard;
