
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="text-center py-8 mt-8 text-green-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Pronostic Pro. Tous droits réservés.</p>
            <p className="mt-2">Les prédictions sont générées par une IA et ne garantissent pas les résultats.</p>
        </footer>
    );
};

export default Footer;
