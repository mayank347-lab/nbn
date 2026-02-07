
import React from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_GROUP_LINK } from '../constants';

const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-1">
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.35 3.45 16.86L2.05 22L7.31 20.6C8.75 21.41 10.36 21.85 12.04 21.85C17.5 21.85 21.95 17.4 21.95 11.94C21.95 6.48 17.5 2 12.04 2M12.04 3.67C16.56 3.67 20.28 7.39 20.28 11.94C20.28 16.48 16.56 20.2 12.04 20.2C10.48 20.2 9 19.78 7.75 19.05L7.1 18.66L3.76 19.64L4.74 16.36L4.35 15.7C3.54 14.35 3.8 12.65 3.8 11.93C3.8 7.38 7.52 3.67 12.04 3.67M9.13 7.5C8.91 7.5 8.7 7.58 8.55 7.73C8.4 7.88 8.1 8.19 8.1 8.71C8.1 9.23 8.53 9.7 8.63 9.85C8.73 10 9.21 10.74 10.71 11.39C12.56 12.2 12.93 12.04 13.2 11.99C13.48 11.94 14.21 11.53 14.43 10.93C14.65 10.33 14.65 9.83 14.58 9.73C14.5 9.63 14.35 9.58 14.1 9.48C13.85 9.38 12.51 8.73 12.26 8.63C12.01 8.53 11.86 8.48 11.71 8.68C11.56 8.88 11.16 9.38 11.01 9.53C10.86 9.68 10.71 9.7 10.46 9.6C10.21 9.5 9.43 9.25 8.48 8.41C7.71 7.73 7.26 6.91 7.11 6.66C6.96 6.41 7.06 6.27 7.16 6.17C7.25 6.07 7.38 5.92 7.53 5.77C7.68 5.62 7.73 5.52 7.83 5.32C7.93 5.12 7.88 4.97 7.83 4.87C7.78 4.77 7.33 3.61 7.13 3.11C6.93 2.61 6.75 2.66 6.6 2.65H6.43C6.28 2.65 6.03 2.7 5.83 2.9C5.63 3.1 5.23 3.5 5.23 4.53C5.23 5.56 5.83 6.53 5.93 6.68C6.03 6.83 7.31 8.95 9.28 9.83C10.05 10.16 10.6 10.33 11.03 10.46C11.5 10.6 11.91 10.58 12.23 10.5C12.58 10.42 13.43 9.93 13.63 9.33C13.83 8.73 13.83 8.23 13.78 8.13C13.73 8.03 13.58 7.98 13.38 7.88C13.18 7.78 11.83 7.13 11.58 7.03C11.33 6.93 11.18 6.88 11.03 7.08C10.88 7.28 10.48 7.78 10.33 7.93C10.18 8.08 10.03 8.13 9.78 8.03C9.53 7.93 8.88 7.68 8.05 6.96C7.38 6.38 6.93 5.61 6.78 5.36C6.63 5.11 6.75 4.97 6.85 4.87C6.94 4.77 7.08 4.62 7.23 4.47C7.38 4.32 7.43 4.22 7.53 4.02C7.63 3.82 7.58 3.67 7.53 3.57C7.48 3.47 7.03 2.31 6.83 1.81C6.63 1.31 6.45 1.36 6.3 1.35C6.15 1.35 5.9 1.4 5.7 1.6C5.5 1.8 5.1 2.2 5.1 3.23C5.1 4.26 5.7 5.23 5.8 5.38C5.9 5.53 7.18 7.65 9.15 8.53C9.93 8.86 10.48 9.03 10.9 9.16C11.38 9.3 11.78 9.28 12.1 9.2C12.45 9.12 13.3 8.63 13.5 8.03C13.7 7.43 13.7 6.93 13.65 6.83C13.6 6.73 13.45 6.68 13.25 6.58C13.05 6.48 11.7 5.83 11.45 5.73C11.2 5.63 11.05 5.58 10.9 5.78C10.75 5.98 10.35 6.48 10.2 6.63C10.05 6.78 9.9 6.83 9.65 6.73C9.4 6.63 8.75 6.38 7.93 5.66C7.25 5.08 6.8 4.31 6.65 4.06C6.5 3.81 6.63 3.67 6.73 3.57C6.81 3.47 6.95 3.32 7.1 3.17C7.25 3.02 7.3 2.92 7.4 2.72C7.5 2.52 7.45 2.37 7.4 2.27C7.35 2.17 6.9 1.01 6.7 0.51C6.5 0.01 6.33 0.06 6.18 0.05L6 0.05C5.85 0.05 5.6 0.1 5.4 0.3C5.2 0.5 4.8 0.9 4.8 1.93C4.8 2.96 5.4 3.93 5.5 4.08C5.6 4.23 6.88 6.35 8.85 7.23C9.63 7.56 10.18 7.73 10.6 7.86C11.08 8 11.48 7.98 11.8 7.9C12.15 7.82 13 7.33 13.2 6.73C13.4 6.13 13.4 5.63 13.35 5.53C13.3 5.43 13.15 5.38 12.95 5.28C12.75 5.18 11.4 4.53 11.15 4.43C10.9 4.33 10.75 4.28 10.6 4.48C10.45 4.68 10.05 5.18 9.9 5.33C9.75 5.48 9.6 5.53 9.35 5.43C9.1 5.33 8.45 5.08 7.63 4.36C6.95 3.78 6.5 3.01 6.35 2.76C6.2 2.51 6.33 2.37 6.43 2.27C6.51 2.17 6.65 2.02 6.8 1.87C6.95 1.72 7 1.62 7.1 1.42C7.2 1.22 7.15 1.07 7.1 0.97C7.05 0.87 6.6  -0.29 6.4 -0.79C6.2 -1.29 6.03 -1.24 5.88 -1.25L5.7 -1.25C5.55 -1.25 5.3 -1.2 5.1 -1C4.9 -0.8 4.5 -0.4 4.5 0.63C4.5 1.66 5.1 2.63 5.2 2.78C5.3 2.93 6.58 5.05 8.55 5.93C9.33 6.26 9.88 6.43 10.3 6.56C10.78 6.7 11.18 6.68 11.5 6.6C11.85 6.52 12.7 6.03 12.9 5.43C13.1 4.83 13.1 4.33 13.05 4.23C13 4.13 12.85 4.08 12.65 3.98C12.45 3.88 11.1 3.23 10.85 3.13C10.6 3.03 10.45 2.98 10.3 3.18C10.15 3.38 9.75 3.88 9.6 4.03C9.45 4.18 9.3 4.23 9.05 4.13C8.8 4.03 8.15 3.78 7.33 3.06C6.65 2.48 6.2 1.71 6.05 1.46C5.9 1.21 6.03 1.07 6.13 0.97C6.21 0.87 6.35 0.72 6.5 0.57C6.65 0.42 6.7 0.32 6.8 0.12C6.9 -0.08 6.85 -0.23 6.8 -0.33C6.75 -0.43 6.3 -1.59 6.1 -2.09C5.9 -2.59 5.73 -2.54 5.58 -2.55L5.4 -2.55Z" />
    </svg>
);


const HomePage: React.FC = () => {
    return (
        <div className="text-center">
            <div className="py-20">
                <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-500 text-transparent bg-clip-text">
                    RGPV Notes Hub
                </h1>
                <p className="mt-4 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
                    Your one-stop destination for all semester notes and exam tips. Organized, simple, and free.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
                <NavCard to="/semester/1" title="Semester 1" />
                <NavCard to="/semester/2" title="Semester 2" />
                <NavCard to="/semester/3" title="Semester 3" />
                <NavCard to="/exam-tips" title="Exam Tips" />
            </div>

            <div>
                <a 
                    href={WHATSAPP_GROUP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-transform transform hover:scale-105"
                >
                    <WhatsAppIcon />
                    Join WhatsApp Group
                </a>
                <p className="text-sm text-slate-400 mt-4">Connect with peers and get instant updates!</p>
            </div>
        </div>
    );
};

interface NavCardProps {
    to: string;
    title: string;
}

const NavCard: React.FC<NavCardProps> = ({ to, title }) => (
    <Link to={to} className="group bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-cyan-500 hover:bg-slate-700/50 transition-all duration-300 flex items-center justify-center">
        <h2 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">{title}</h2>
        <ChevronRightIcon />
    </Link>
);


export default HomePage;
