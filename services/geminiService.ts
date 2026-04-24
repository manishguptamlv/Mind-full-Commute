import { GoogleGenAI } from "@google/genai";
import { User } from '../types';

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const generateIceBreaker = async (user1: User, user2: User): Promise<string> => {
  const client = getAI();
  if (!client) return "Discuss your role at the company and your daily commute.";

  try {
    const prompt = `
      Create a fun, professional, and short "Ice Breaker" conversation starter for two colleagues sharing a car ride.
      
      Rider 1: ${user1.name} (${user1.role}, Dept: ${user1.department}). Interests: ${user1.topics.join(', ')}.
      Rider 2: ${user2.name} (${user2.role}, Dept: ${user2.department}). Interests: ${user2.topics.join(', ')}.
      
      Keep it under 30 words. Focus on shared interests if any.
    `;

    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Ask about their weekend plans!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "What are you working on this week?";
  }
};

export const getSustainabilityTip = async (): Promise<string> => {
    const client = getAI();
    if (!client) return "Carpooling saves money and the planet.";

    try {
        const response = await client.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: "Give me one short, inspiring fact (under 20 words) about how carpooling helps the environment. Format as a plain string.",
        });
        return response.text || "Every shared ride reduces traffic congestion significantly.";
    } catch (e) {
        return "Every shared ride reduces traffic congestion significantly.";
    }
}