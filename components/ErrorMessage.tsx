
import React from 'react';

interface ErrorMessageProps {
    message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
    return (
        <div className="bg-red-900/50 border-2 border-red-500 text-red-200 px-4 py-3 rounded-lg relative my-8 animate-fade-in" role="alert">
            <strong className="font-bold">Erreur !</strong>
            <span className="block sm:inline ml-2">{message}</span>
        </div>
    );
};

export default ErrorMessage;
