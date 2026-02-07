
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEMESTER_DATA } from '../constants';
import NoteCard from '../components/NoteCard';

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
    </svg>
);

const SemesterNotesPage: React.FC = () => {
    const { sem } = useParams<{ sem: string }>();

    if (!sem || !SEMESTER_DATA[sem]) {
        return (
            <div className="text-center">
                <h1 className="text-4xl font-bold text-red-500">Semester Not Found</h1>
                <p className="mt-4 text-slate-300">The requested semester notes could not be found.</p>
                <Link to="/" className="mt-8 inline-block bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-500">
                    Go to Home
                </Link>
            </div>
        );
    }
    
    const subjects = SEMESTER_DATA[sem];

    return (
        <div>
            <Link to="/" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
                <ArrowLeftIcon />
                Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Semester {sem} Notes
            </h1>
            <p className="text-lg text-slate-400 mb-12">
                Download notes for all subjects of the {sem}{sem === '1' ? 'st' : sem === '2' ? 'nd' : sem === '3' ? 'rd' : 'th'} semester.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {subjects.map(subject => (
                    <NoteCard key={subject.id} subject={subject} />
                ))}
            </div>
        </div>
    );
};

export default SemesterNotesPage;
