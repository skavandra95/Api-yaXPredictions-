
import React, { useEffect, useRef } from 'react';

declare global {
    interface Window {
        markdownit: any;
    }
}
interface ResultDisplayProps {
    analysis: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ analysis }) => {
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (analysis && contentRef.current) {
            const md = window.markdownit({
                html: false, // Disallow HTML tags in result
                linkify: true,
                typographer: true,
            });
            contentRef.current.innerHTML = md.render(analysis);
        }
    }, [analysis]);

    return (
        <div className="bg-black/20 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/10 mt-8 animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-6 flex items-center gap-3">
                <span className="text-2xl">📊</span>
                Analyse Détaillée du Match
            </h2>
            <div
                ref={contentRef}
                className="prose prose-invert prose-lg max-w-none 
                           prose-headings:text-green-300 prose-headings:font-semibold
                           prose-strong:text-white 
                           prose-blockquote:border-l-yellow-400 prose-blockquote:text-gray-300
                           prose-ul:list-none prose-ul:pl-0
                           prose-li:before:content-['-'] prose-li:before:mr-2 prose-li:before:text-yellow-400"
            >
            </div>
        </div>
    );
};

export default ResultDisplay;
