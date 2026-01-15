
import React from 'react';

const LoadingSpinner: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center text-center my-10">
            <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-4 border-green-500 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-yellow-400 rounded-full animate-spin"></div>
                <div className="absolute inset-4 flex items-center justify-center text-3xl">⚽</div>
            </div>
            <p className="mt-4 text-lg text-green-200 animate-pulse">Recherche des dernières données...</p>
        </div>
    );
};

export default LoadingSpinner;
