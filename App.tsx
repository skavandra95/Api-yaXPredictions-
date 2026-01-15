
import React, { useState, useCallback } from 'react';
import { fetchMatchAnalysis } from './services/geminiService';
import Header from './components/Header';
import TeamInputForm from './components/TeamInputForm';
import LoadingSpinner from './components/LoadingSpinner';
import ResultDisplay from './components/ResultDisplay';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [homeTeam, setHomeTeam] = useState<string>('');
    const [awayTeam, setAwayTeam] = useState<string>('');
    const [analysis, setAnalysis] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalyze = useCallback(async () => {
        if (!homeTeam || !awayTeam) {
            setError('Veuillez entrer les noms des deux équipes.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setAnalysis(null);

        try {
            const result = await fetchMatchAnalysis(homeTeam, awayTeam);
            setAnalysis(result);
        } catch (err) {
            if (err instanceof Error) {
                setError(`Erreur lors de l'analyse : ${err.message}. Vérifiez votre clé API et réessayez.`);
            } else {
                setError('Une erreur inconnue est survenue.');
            }
        } finally {
            setIsLoading(false);
        }
    }, [homeTeam, awayTeam]);

    return (
        <div className="min-h-screen bg-green-900 bg-[url('https://www.transparenttextures.com/patterns/soccer.png')] text-white font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-4xl mx-auto">
                <Header />
                <main>
                    <TeamInputForm
                        homeTeam={homeTeam}
                        setHomeTeam={setHomeTeam}
                        awayTeam={awayTeam}
                        setAwayTeam={setAwayTeam}
                        onAnalyze={handleAnalyze}
                        isLoading={isLoading}
                    />
                    
                    {isLoading && <LoadingSpinner />}
                    {error && <ErrorMessage message={error} />}
                    {analysis && <ResultDisplay analysis={analysis} />}
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default App;
