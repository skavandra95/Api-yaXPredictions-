
import React from 'react';

interface TeamInputFormProps {
    homeTeam: string;
    setHomeTeam: (value: string) => void;
    awayTeam: string;
    setAwayTeam: (value:string) => void;
    onAnalyze: () => void;
    isLoading: boolean;
}

const TeamInputForm: React.FC<TeamInputFormProps> = ({
    homeTeam,
    setHomeTeam,
    awayTeam,
    setAwayTeam,
    onAnalyze,
    isLoading
}) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAnalyze();
    };

    return (
        <div className="bg-black/20 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/10 mb-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div>
                        <label htmlFor="home-team" className="block text-sm font-medium text-green-200 mb-2">Équipe Domicile</label>
                        <input
                            id="home-team"
                            type="text"
                            value={homeTeam}
                            onChange={(e) => setHomeTeam(e.target.value)}
                            placeholder="Ex: Real Madrid"
                            className="w-full bg-gray-800/50 border-2 border-gray-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition duration-200"
                            disabled={isLoading}
                        />
                    </div>
                    <div>
                        <label htmlFor="away-team" className="block text-sm font-medium text-green-200 mb-2">Équipe Extérieur</label>
                        <input
                            id="away-team"
                            type="text"
                            value={awayTeam}
                            onChange={(e) => setAwayTeam(e.target.value)}
                            placeholder="Ex: FC Barcelona"
                            className="w-full bg-gray-800/50 border-2 border-gray-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition duration-200"
                            disabled={isLoading}
                        />
                    </div>
                </div>
                <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-yellow-400 text-green-900 font-bold py-4 px-6 rounded-full text-lg hover:bg-yellow-300 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                    disabled={isLoading}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                    <span>{isLoading ? 'Analyse en cours...' : 'Analyser le Match'}</span>
                </button>
            </form>
        </div>
    );
};

export default TeamInputForm;
