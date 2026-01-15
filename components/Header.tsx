
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="text-center py-8 sm:py-12">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white flex items-center justify-center gap-4">
                <span className="text-yellow-400">⚽</span>
                <span>Pronostic Pro</span>
                <span className="text-yellow-400">🏆</span>
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-green-200">
                Votre expert en analyse de matchs de football, propulsé par l'IA.
            </p>
        </header>
    );
};

export default Header;
