
import { GoogleGenAI, Type } from "@google/genai";
import { Trend } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async getSmartTrends(): Promise<Trend[]> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'Generate 5 trending topics for a tech-focused social media platform. Include category and estimated tweet count.',
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                topic: { type: Type.STRING },
                category: { type: Type.STRING },
                tweetCount: { type: Type.STRING }
              },
              required: ['topic', 'category', 'tweetCount']
            }
          }
        }
      });
      return JSON.parse(response.text || '[]');
    } catch (error) {
      console.error("Error fetching trends:", error);
      return [
        { topic: "JavaScript", category: "Technology", tweetCount: "120K" },
        { topic: "React19", category: "Coding", tweetCount: "85K" },
        { topic: "GeminiAPI", category: "AI", tweetCount: "50K" }
      ];
    }
  },

  async helpRefineTweet(draft: string): Promise<string> {
    if (!draft) return "";
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Refine this tweet to be more engaging and concise, keeping the tone similar: "${draft}"`,
        config: {
          systemInstruction: "You are a social media expert. Provide only the refined text, no preamble."
        }
      });
      return response.text || draft;
    } catch (error) {
      console.error("Error refining tweet:", error);
      return draft;
    }
  }
};
