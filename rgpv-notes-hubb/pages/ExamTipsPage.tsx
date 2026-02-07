
import React from 'react';
import { Link } from 'react-router-dom';

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
    </svg>
);

const LightBulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.311a11.999 11.999 0 0 1-5.25 0m5.25 0a11.999 11.999 0 0 0 5.25 0M4.5 12.75a7.5 7.5 0 0 1 15 0m-15 0a7.5 7.5 0 0 0 15 0" />
    </svg>
);


const ExamTipsPage: React.FC = () => {
    return (
        <div>
            <Link to="/" className="inline-flex items-center text-cyan-400 hover:text-cyan-300 mb-8 transition-colors">
                <ArrowLeftIcon />
                Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                Ace Your RGPV Exams
            </h1>
            <p className="text-lg text-slate-400 mb-12">
                Proven tips and strategies for success.
            </p>

            <div className="space-y-12">
                <TipSection title="The Marathon: Pre-Exam Preparation">
                    <Tip title="Know Your Syllabus" description="Don't just read it; understand the weightage of each unit. Prioritize important topics that are frequently asked." />
                    <Tip title="Consistent Study" description="Avoid last-minute cramming. Dedicate a few hours every day to build a strong foundation. Consistency is key." />
                    <Tip title="Previous Year Papers" description="This is your secret weapon. Solve at least the last 5 years' papers to understand the exam pattern and question types." />
                    <Tip title="Make Short Notes" description="Create concise notes, formulas, and diagrams for each subject. These are invaluable for quick revision." />
                </TipSection>

                <TipSection title="The Sprint: During The Exam">
                    <Tip title="Time Management is Crucial" description="Before starting, allocate a specific amount of time for each question based on its marks. Stick to your schedule." />
                    <Tip title="Read the Paper Carefully" description="Spend the first 5-10 minutes reading the entire question paper. Choose the questions you are most confident about to attempt first." />
                    <Tip title="Presentation Matters" description="Write neatly, use diagrams and flowcharts where possible, and underline key points. A well-presented answer sheet is easier to grade." />
                    <Tip title="Don't Leave Questions Blank" description="Attempt every question. Even if you don't know the complete answer, write down relevant points, formulas, or concepts." />
                </TipSection>

                 <TipSection title="The Mindset: General Tips">
                    <Tip title="Stay Healthy" description="A healthy mind resides in a healthy body. Ensure you get 7-8 hours of sleep, eat nutritious food, and stay hydrated." />
                    <Tip title="Positive Mindset" description="Believe in your preparation. A confident and calm approach can significantly improve your performance." />
                    <Tip title="Group Study Effectively" description="Discuss complex topics and solve problems with friends. It helps in clearing doubts and learning different approaches. Avoid distractions." />
                </TipSection>
            </div>
        </div>
    );
};

interface TipSectionProps {
    title: string;
    children: React.ReactNode;
}

const TipSection: React.FC<TipSectionProps> = ({ title, children }) => (
    <div className="bg-slate-800/50 p-8 rounded-lg border border-slate-700">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">{title}</h2>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);


interface TipProps {
    title: string;
    description: string;
}

const Tip: React.FC<TipProps> = ({ title, description }) => (
    <div className="flex items-start gap-4 p-4 bg-slate-800 rounded-md">
        <div className="flex-shrink-0 text-cyan-500 mt-1">
            <LightBulbIcon />
        </div>
        <div>
            <h4 className="font-semibold text-white text-lg">{title}</h4>
            <p className="text-slate-400">{description}</p>
        </div>
    </div>
);


export default ExamTipsPage;
