
import { GoogleGenAI } from "@google/genai";
import { ANALYSIS_PROMPT_TEMPLATE } from '../constants';

// It is recommended to use an environment variable for the API key in a real application.
// For this example, we assume `process.env.API_KEY` is available.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const fetchMatchAnalysis = async (homeTeam: string, awayTeam: string): Promise<string> => {
    const prompt = ANALYSIS_PROMPT_TEMPLATE
        .replace('[ÉQUIPE_DOMICILE]', homeTeam)
        .replace('[ÉQUIPE_EXTÉRIEUR]', awayTeam);

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-pro-preview", // Using a model that supports search for up-to-date info
            contents: prompt,
            config: {
                tools: [{googleSearch: {}}],
            },
        });

        if (response.text) {
            return response.text;
        } else {
            throw new Error("La réponse de l'API était vide.");
        }
    } catch (error) {
        console.error("Gemini API Error:", error);
        throw new Error("Impossible de communiquer avec l'API Gemini. Assurez-vous que votre clé API est valide et que le modèle 'gemini-3-pro-preview' est accessible.");
    }
};
