import { GoogleGenAI } from "@google/genai";
import { EmotionType } from '../types';

// Use gemini-2.5-flash as requested by system instructions for generic Flash usage
const MODEL_NAME = 'gemini-2.5-flash';

// API Key must be obtained exclusively from process.env.API_KEY
const aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCoachResponse = async (
    emotion: EmotionType,
    intensity: number,
    trigger: string,
    language: string
): Promise<string> => {
    
    try {
        const prompt = `
        Context: You are an empathetic addiction recovery coach for an app called "Companion Journey".
        User Status:
        - Emotion: ${emotion}
        - Intensity: ${intensity}/10
        - Trigger: ${trigger || "Not specified"}
        - Language: ${language}

        Task: Provide a short, supportive response.
        Requirements:
        1. Acknowledge the emotion with empathy.
        2. Praise the user for checking in.
        3. Suggest 1 micro-action (takes < 5 mins) to cope or celebrate.
        4. Use 1-2 comforting emojis.
        5. Keep it under 50 words.
        6. Respond strictly in the specified Language (${language}).
        `;

        const response = await aiClient.models.generateContent({
            model: MODEL_NAME,
            contents: prompt,
        });

        return response.text || "Keep going, you are doing great.";

    } catch (error) {
        console.error("Gemini API Error:", error);
        return "You are strong. Take a deep breath. We are in this together.";
    }
};